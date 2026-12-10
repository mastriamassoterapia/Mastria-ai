"use strict";

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error("Configuração ausente no servidor: " + name);
  return value;
}

function supabaseHeaders(extra = {}) {
  const key = requiredEnv("SUPABASE_SERVICE_ROLE_KEY");
  return {
    apikey: key,
    Authorization: "Bearer " + key,
    "Content-Type": "application/json",
    ...extra
  };
}

function supabaseUrl(path) {
  return requiredEnv("SUPABASE_URL").replace(/\/$/, "") + "/rest/v1/" + path;
}

async function supabaseRequest(path, options = {}) {
  const response = await fetch(supabaseUrl(path), {
    ...options,
    headers: supabaseHeaders(options.headers || {})
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (_) { data = text; }
  if (!response.ok) {
    const error = new Error("Falha na operação do banco de dados.");
    error.status = response.status;
    error.details = data;
    throw error;
  }
  return data;
}

function json(res, status, body) {
  return res.status(status).json(body);
}

function normalizeEmail(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

module.exports = { requiredEnv, supabaseRequest, json, normalizeEmail };
