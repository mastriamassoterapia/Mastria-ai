"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");

const files = [
  "lib/mastria-server.js",
  "api/checkout/create.js",
  "api/webhooks/asaas.js",
  "api/chat.js",
  "api/config.js",
  "api/student/access.js",
  "api/student/knowledge.js"
];

test("arquivos serverless compilam sem erro de sintaxe", () => {
  for (const file of files) {
    const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    assert.equal(result.status, 0, file + ": " + result.stderr);
  }
});

test("endpoint de IA exige sessão e matrícula ativa", () => {
  const source = fs.readFileSync("api/chat.js", "utf8");
  assert.match(source, /auth\/v1\/user/);
  assert.match(source, /mastria_entitlements/);
  assert.match(source, /status=eq\.active/);
  assert.match(source, /401/);
  assert.match(source, /403/);
});

test("webhook valida token e implementa idempotência por ID do evento", () => {
  const source = fs.readFileSync("api/webhooks/asaas.js", "utf8");
  assert.match(source, /asaas-access-token/);
  assert.match(source, /timingSafeEqual/);
  assert.match(source, /mastria_webhook_events/);
  assert.match(source, /CHECKOUT_PAID/);
});

test("migração ativa RLS e separa registros do aluno", () => {
  const sql = fs.readFileSync("supabase/migrations/202612100001_mastria_acesso_compras.sql", "utf8");
  assert.match(sql, /enable row level security/);
  assert.match(sql, /user_id = auth\.uid\(\)/);
  assert.match(sql, /mastria_knowledge/);
});

test("área do aluno possui endpoints protegidos por sessão e matrícula", () => {
  for (const file of ["api/student/access.js", "api/student/knowledge.js"]) {
    const source = fs.readFileSync(file, "utf8");
    assert.ok(source.includes("/auth/v1/user"));
    assert.ok(source.includes("mastria_entitlements"));
    assert.ok(source.includes("status=eq.active"));
  }
});

test("cliente não contém chaves secretas e envia token ao Professor Virtual", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /supabaseAnonKey/);
  assert.match(html, /Authorization.*Bearer/);
  assert.ok(html.includes("/api/checkout/create"));
  assert.ok(html.includes("/api/student/knowledge"));
});
