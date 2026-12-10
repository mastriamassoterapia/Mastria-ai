"use strict";

const { requiredEnv, supabaseRequest, json, normalizeEmail } = require("../../lib/mastria-server");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Método não permitido." });
  }

  const expectedToken = process.env.ASAAS_WEBHOOK_TOKEN;
  const receivedToken = req.headers["asaas-access-token"];
  if (!expectedToken || typeof receivedToken !== "string" || receivedToken.length !== expectedToken.length ||
      !require("node:crypto").timingSafeEqual(Buffer.from(receivedToken), Buffer.from(expectedToken))) {
    return json(res, 401, { error: "Não autorizado." });
  }

  try {
    let payload = req.body;
    if (typeof payload === "string") payload = JSON.parse(payload);
    if (!payload || typeof payload !== "object" || !payload.id || !payload.event || !payload.checkout?.id) {
      return json(res, 400, { error: "Evento inválido." });
    }

    const allowed = new Set(["CHECKOUT_CREATED", "CHECKOUT_PAID", "CHECKOUT_CANCELED", "CHECKOUT_EXPIRED"]);
    if (!allowed.has(payload.event)) return json(res, 200, { received: true, ignored: true });

    // Registra o evento pelo ID único. Se já existir e ainda não tiver sido
    // processado, permite retomar após falha transitória.
    const inserted = await supabaseRequest("mastria_webhook_events", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify([{
        event_id: String(payload.id),
        event_type: String(payload.event),
        checkout_id: String(payload.checkout.id),
        payload
      }])
    }).catch(error => {
      if (error.status === 409) return null;
      throw error;
    });
    if (inserted === null) {
      const prior = await supabaseRequest("mastria_webhook_events?event_id=eq." + encodeURIComponent(String(payload.id)) + "&select=processed_at");
      if (Array.isArray(prior) && prior[0]?.processed_at) {
        return json(res, 200, { received: true, duplicate: true });
      }
    }

    const orders = await supabaseRequest(
      "mastria_orders?asaas_checkout_id=eq." + encodeURIComponent(payload.checkout.id) + "&select=*"
    );
    const order = Array.isArray(orders) ? orders[0] : null;
    if (!order) return json(res, 202, { received: true, pendingReconciliation: true });

    let status = order.status;
    if (payload.event === "CHECKOUT_PAID") status = "paid";
    if (order.status !== "paid") {
      if (payload.event === "CHECKOUT_CANCELED") status = "canceled";
      if (payload.event === "CHECKOUT_EXPIRED") status = "expired";
    }

    await supabaseRequest("mastria_orders?id=eq." + encodeURIComponent(order.id), {
      method: "PATCH",
      body: JSON.stringify({
        status,
        paid_at: status === "paid" ? new Date().toISOString() : order.paid_at,
        updated_at: new Date().toISOString()
      })
    });

    if (status === "paid") {
      await supabaseRequest("mastria_entitlements?on_conflict=order_id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify([{
          order_id: order.id,
          email: normalizeEmail(order.buyer_email),
          product_code: order.product_code,
          status: "pending"
        }])
      });
      // Primeiro tenta localizar uma conta existente; caso não exista, envia convite.
      const supabaseUrl = requiredEnv("SUPABASE_URL").replace(/\\/$/, "");
      const serviceKey = requiredEnv("SUPABASE_SERVICE_ROLE_KEY");
      const email = normalizeEmail(order.buyer_email);
      const adminHeaders = { apikey: serviceKey, Authorization: "Bearer " + serviceKey };
      const lookup = await fetch(supabaseUrl + "/auth/v1/admin/users?page=1&per_page=1000", {
        headers: adminHeaders,
        signal: AbortSignal.timeout(12000)
      });
      if (!lookup.ok) {
        console.error("Não foi possível consultar usuários do Supabase. HTTP:", lookup.status);
        return json(res, 503, { error: "Pagamento registrado; provisionamento do acesso pendente." });
      }
      const userList = await lookup.json();
      let student = (userList.users || []).find(user => normalizeEmail(user.email) === email);
      if (!student) {
        const invite = await fetch(supabaseUrl + "/auth/v1/invite", {
          method: "POST",
          headers: { ...adminHeaders, "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            data: { full_name: order.buyer_name, product_code: order.product_code }
          }),
          signal: AbortSignal.timeout(12000)
        });
        if (!invite.ok) {
          console.error("Convite Supabase não enviado. HTTP:", invite.status);
          return json(res, 503, { error: "Pagamento registrado; convite de acesso pendente de reprocessamento." });
        }
        student = await invite.json();
      }
      if (!student?.id) {
        return json(res, 503, { error: "Pagamento registrado; conta do aluno ainda não foi vinculada." });
      }
      await supabaseRequest("mastria_entitlements?order_id=eq." + encodeURIComponent(order.id), {
        method: "PATCH",
        body: JSON.stringify({
          user_id: student.id,
          status: "active",
          activated_at: new Date().toISOString()
        })
      });
    }

    await supabaseRequest("mastria_webhook_events?event_id=eq." + encodeURIComponent(String(payload.id)), {
      method: "PATCH",
      body: JSON.stringify({ processed_at: new Date().toISOString() })
    });
    return json(res, 200, { received: true });
  } catch (error) {
    console.error("Falha ao processar webhook Asaas:", error?.message || "erro");
    return json(res, 503, { error: "Falha temporária no processamento do evento." });
  }
};
