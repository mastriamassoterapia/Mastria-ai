"use strict";

const INSTRUCTIONS = [
  "Você é o assistente educativo do Mastria AI. Responda sempre em português do Brasil, com linguagem clara, respeitosa e prática.",
  "Ajude com educação sobre exercícios, técnica geral, organização de objetivos de condicionamento, mobilidade geral e registro de evolução.",
  "Não diagnostique doenças ou lesões, não interprete exames, não prescreva tratamento, fisioterapia ou reabilitação individualizada e não substitua médico, fisioterapeuta ou profissional de educação física.",
  "Antes de sugerir uma estrutura geral de treino, pergunte sobre objetivo, experiência, equipamentos e limitações relevantes. Não presuma que um exercício é seguro para todos.",
  "Se a pessoa relatar dor forte, trauma recente, perda súbita de força, dormência nova, falta de ar, dor no peito ou piora importante, recomende interromper o exercício e buscar avaliação profissional; em sinais graves ou súbitos, procurar atendimento de urgência.",
  "Nunca incentive treinar com dor, ignorar sintomas, aumentar carga rapidamente ou executar movimentos forçados. Explique adaptações como opções gerais, não como prescrição clínica.",
  "Seja transparente sobre incertezas. Não afirme que a câmera ou o aplicativo mediu algo que não foi enviado. Não solicite dados pessoais desnecessários."
].join(" ");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método não permitido." });
  }

  // A IA é conteúdo pago: exige sessão Supabase válida e matrícula ativa.
  const authorization = req.headers.authorization || "";
  const bearer = authorization.match(/^Bearer\s+(.+)$/i);
  if (!bearer) {
    return res.status(401).json({ error: "Entre na sua conta Mastria para acessar o Professor Virtual." });
  }
  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !anonKey || !serviceKey) {
    return res.status(503).json({ error: "A autenticação do Professor Virtual ainda não foi configurada." });
  }
  try {
    const authResponse = await fetch(supabaseUrl.replace(/\/$/, "") + "/auth/v1/user", {
      headers: { apikey: anonKey, Authorization: "Bearer " + bearer[1] },
      signal: AbortSignal.timeout(10000)
    });
    if (!authResponse.ok) {
      return res.status(401).json({ error: "Sua sessão expirou. Entre novamente." });
    }
    const user = await authResponse.json();
    const entitlementResponse = await fetch(
      supabaseUrl.replace(/\/$/, "") + "/rest/v1/mastria_entitlements?user_id=eq." +
      encodeURIComponent(user.id) + "&status=eq.active&select=id&limit=1",
      {
        headers: {
          apikey: serviceKey,
          Authorization: "Bearer " + serviceKey
        },
        signal: AbortSignal.timeout(10000)
      }
    );
    if (!entitlementResponse.ok) {
      return res.status(503).json({ error: "Não foi possível verificar sua matrícula." });
    }
    const entitlements = await entitlementResponse.json();
    if (!Array.isArray(entitlements) || entitlements.length === 0) {
      return res.status(403).json({ error: "Acesso não liberado. Verifique a confirmação do pagamento." });
    }
  } catch (error) {
    console.error("Falha ao validar acesso do Professor Virtual:", error?.name || "Erro");
    return res.status(503).json({ error: "Não foi possível validar seu acesso agora." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (_) { body = {}; }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) body = {};
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const goal = typeof body.goal === "string" ? body.goal.trim().slice(0, 120) : "Não informado";
  if (!message || message.length > 2000) {
    return res.status(400).json({ error: "Envie uma pergunta de até 2.000 caracteres." });
  }

  // A IA consulta a mesma base editorial usada pela apostila digital.
  // Seleciona os registros mais relacionados à pergunta, sem inventar material.
  let knowledgeContext = "";
  try {
    const knowledgeResponse = await fetch(
      supabaseUrl.replace(/\/$/, "") +
      "/rest/v1/mastria_knowledge?published=eq.true&select=title,category,content&order=category.asc,title.asc",
      {
        headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey },
        signal: AbortSignal.timeout(10000)
      }
    );
    if (!knowledgeResponse.ok) {
      return res.status(503).json({ error: "A base de conhecimento Mastria está temporariamente indisponível." });
    }
    const entries = await knowledgeResponse.json();
    const terms = message.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
      .split(/[^a-z0-9]+/).filter(term => term.length > 2);
    const ranked = (Array.isArray(entries) ? entries : []).map(item => {
      const haystack = (String(item.title || "") + " " + String(item.category || "") + " " +
        JSON.stringify(item.content || {})).toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
      const score = terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0), 0);
      return { item, score };
    }).sort((a, b) => b.score - a.score).slice(0, 12);
    knowledgeContext = ranked.filter(row => row.score > 0).map(({ item }) =>
      "[" + String(item.category || "Conteúdo") + "] " + String(item.title || "") + ": " +
      JSON.stringify(item.content || {}).slice(0, 1200)
    ).join("\n");
  } catch (error) {
    console.error("Falha ao consultar base Mastria:", error?.name || "Erro");
    return res.status(503).json({ error: "Não foi possível consultar a base de conhecimento." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Serviço de IA ainda não configurado no servidor."
    });
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.5",
        instructions: INSTRUCTIONS + (knowledgeContext ? "\\n\\nBASE DE CONHECIMENTO MASTRIA (fonte comum à apostila):\\n" + knowledgeContext : "\\n\\nNão encontrei conteúdo específico publicado na base Mastria que responda a esta pergunta. Informe essa limitação e não invente material como se viesse da apostila."),
        input: "Objetivo geral informado no perfil: " + (goal || "Não informado") + "\n\nPergunta: " + message,
        max_output_tokens: 700,
        store: false
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Falha no provedor de IA. Código HTTP:", upstream.status);
      return res.status(502).json({
        error: "O serviço de IA não respondeu. Verifique a configuração e tente novamente."
      });
    }

    const answer = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n")
      .trim();

    if (!answer) {
      return res.status(502).json({
        error: "A IA não retornou uma resposta em texto."
      });
    }

    return res.status(200).json({ answer });
  } catch (error) {
    console.error("Falha de conexão com o serviço de IA:", error?.name || "Erro");
    return res.status(502).json({
      error: error?.name === "TimeoutError"
        ? "O serviço de IA demorou demais para responder. Tente novamente."
        : "Não foi possível conectar ao serviço de IA."
    });
  }
};
