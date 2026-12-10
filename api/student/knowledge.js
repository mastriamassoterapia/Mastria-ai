"use strict";
const { requiredEnv, supabaseRequest, json } = require("../../lib/mastria-server");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return json(res, 405, { error: "Método não permitido." });
  }
  const token = (req.headers.authorization || "").match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json(res, 401, { error: "Entre na sua conta Mastria." });
  try {
    const base = requiredEnv("SUPABASE_URL").replace(/\/$/, "");
    const anon = requiredEnv("SUPABASE_ANON_KEY");
    const auth = await fetch(base + "/auth/v1/user", {
      headers: { apikey: anon, Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(10000)
    });
    if (!auth.ok) return json(res, 401, { error: "Sessão inválida ou expirada." });
    const user = await auth.json();
    const entitlements = await supabaseRequest(
      "mastria_entitlements?user_id=eq." + encodeURIComponent(user.id) +
      "&status=eq.active&select=id&limit=1"
    );
    if (!Array.isArray(entitlements) || !entitlements.length) return json(res, 403, { error: "Acesso à apostila não liberado." });
    const rows = await supabaseRequest(
      "mastria_knowledge?published=eq.true&select=slug,title,category,content,version,updated_at&order=category.asc,title.asc"
    );
    return json(res, 200, { items: rows || [] });
  } catch (error) {
    console.error("Falha ao carregar apostila:", error?.message || "erro");
    return json(res, 503, { error: "Não foi possível carregar a apostila agora." });
  }
};
