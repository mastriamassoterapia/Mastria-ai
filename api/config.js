"use strict";
module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) return res.status(503).json({ error: "Autenticação Mastria ainda não configurada." });
  return res.status(200).json({ supabaseUrl: url, supabaseAnonKey: anonKey, productPrice: process.env.MASTRIA_PRODUCT_PRICE || null });
};
