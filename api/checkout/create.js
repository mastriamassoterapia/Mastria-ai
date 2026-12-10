"use strict";

const { requiredEnv, supabaseRequest, json, normalizeEmail } = require("../../lib/mastria-server");

const PRODUCTS = {
  mastria_ai_aluno: {
    name: "Acesso Mastria AI — Aluno",
    description: "Acesso à apostila digital e ao Professor Virtual Mastria.",
    amountEnv: "MASTRIA_PRODUCT_PRICE"
  }
};

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Método não permitido." });
  }

  try {
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body);
    if (!body || typeof body !== "object" || Array.isArray(body)) body = {};

    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const email = normalizeEmail(body.email);
    const productCode = typeof body.productCode === "string" ? body.productCode : "mastria_ai_aluno";
    const product = PRODUCTS[productCode];
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !product) {
      return json(res, 400, { error: "Informe nome, e-mail válido e produto disponível." });
    }

    const amount = Number(requiredEnv(product.amountEnv));
    if (!Number.isFinite(amount) || amount <= 0) {
      return json(res, 503, { error: "Preço do produto ainda não configurado." });
    }

    const externalReference = "mastria_" + crypto.randomUUID();
    const orderRows = await supabaseRequest("mastria_orders", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify([{
        external_reference: externalReference,
        product_code: productCode,
        buyer_name: name,
        buyer_email: email,
        amount,
        status: "pending"
      }])
    });
    const order = Array.isArray(orderRows) ? orderRows[0] : null;
    if (!order) throw new Error("Não foi possível registrar o pedido.");

    const sandbox = process.env.ASAAS_ENVIRONMENT !== "production";
    const baseUrl = sandbox ? "https://api-sandbox.asaas.com/v3" : "https://api.asaas.com/v3";
    const apiKey = requiredEnv("ASAAS_API_KEY");
    const appUrl = requiredEnv("APP_BASE_URL").replace(/\/$/, "");
    const payload = {
      billingTypes: ["PIX", "CREDIT_CARD"],
      chargeTypes: ["DETACHED"],
      minutesToExpire: 1440,
      externalReference,
      customerData: { name, email },
      callback: {
        successUrl: appUrl + "/?checkout=retorno",
        cancelUrl: appUrl + "/?checkout=cancelado",
        expiredUrl: appUrl + "/?checkout=expirado"
      },
      items: [{
        name: product.name,
        description: product.description,
        quantity: 1,
        value: amount
      }]
    };

    const upstream = await fetch(baseUrl + "/checkouts", {
      method: "POST",
      headers: {
        access_token: apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "MastriaAI/1.0"
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000)
    });
    const checkout = await upstream.json().catch(() => ({}));
    if (!upstream.ok || !checkout.id) {
      await supabaseRequest("mastria_orders?id=eq." + encodeURIComponent(order.id), {
        method: "PATCH",
        body: JSON.stringify({ status: "canceled", updated_at: new Date().toISOString() })
      }).catch(() => {});
      console.error("Asaas Checkout falhou:", upstream.status);
      return json(res, 502, { error: "Não foi possível iniciar o pagamento. Tente novamente." });
    }

    await supabaseRequest("mastria_orders?id=eq." + encodeURIComponent(order.id), {
      method: "PATCH",
      body: JSON.stringify({ asaas_checkout_id: checkout.id, updated_at: new Date().toISOString() })
    });

    const checkoutHost = sandbox ? "https://sandbox.asaas.com" : "https://asaas.com";
    const checkoutUrl = checkoutHost + "/checkoutSession/show?id=" + encodeURIComponent(checkout.id);
    return json(res, 200, { checkoutUrl, orderReference: externalReference });
  } catch (error) {
    console.error("Erro ao criar Checkout:", error?.message || "erro");
    return json(res, 503, { error: "Checkout temporariamente indisponível ou não configurado." });
  }
};
