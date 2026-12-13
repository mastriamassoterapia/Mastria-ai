"use strict";
const fs = require("node:fs");
const vm = require("node:vm");
const test = require("node:test");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)].map(m => ({ attributes: m[1], source: m[2] }));

test("a página inicial e as áreas principais existem em português", () => {
  assert.match(html, /<html lang="pt-BR">/);
  for (const id of ["home", "training", "library", "admin", "userPlans"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /data-view="home"/);
  assert.match(html, /data-view="library"/);
});

test("todos os scripts embutidos têm sintaxe válida", () => {
  assert.ok(scripts.length >= 2, "esperava os scripts principais");
  const regularScripts = scripts.filter(script => !/\btype=["']module["']/i.test(script.attributes));
  regularScripts.forEach((script, index) => new vm.Script(script.source, { filename: "index-script-" + index + ".js" }));
  const moduleScripts = scripts.filter(script => /\btype=["']module["']/i.test(script.attributes));
  assert.ok(moduleScripts.length >= 1, "esperava o módulo responsável pelo avatar 3D");
  assert.match(moduleScripts[0].source, /from ['"]https:\/\/esm\.sh\/three/);
});

test("a biblioteca preserva os exercícios e os alertas de segurança", () => {
  assert.match(html, /const exercises=\[/);
  assert.match(html, /const extraExercises=\[/);
  assert.match(html, /exercises\.push\(\.\.\.extraExercises\)/);
  assert.match(html, /Não treine com dor aguda|interrompa se houver dor/i);
  for (const name of ["Agachamento com apoio", "Marcha sentada para iliopsoas", "Abdominal curto", "Prancha lateral na parede", "Mobilidade cervical de rotação curta"]) {
    assert.ok(html.includes(name), "exercício ausente: " + name);
  }
});

test("os exercícios revisados têm instruções próprias, não textos genéricos", () => {
  const reviewed = [
    "Remada com elástico", "Extensão isométrica de punho contra a outra mão", "Extensão de cotovelo isométrica",
    "Rosca martelo com carga leve", "Extensão de tríceps com faixa leve",
    "Pronação e supinação do antebraço", "Flexão de punho sem carga", "Extensão de punho sem carga",
    "Abertura dos dedos com elástico leve", "Aperto de toalha macia", "Mobilidade de dedos e polegar",
    "Caminhada leve com intervalos", "Bicicleta estacionária leve", "Dança livre de baixo impacto",
    "Respiração com expansão costal", "Alongamento posterior da coxa sentado",
    "Alongamento de grande dorsal sentado", "Adução isométrica de quadril sentado com almofada",
    "Extensão torácica em quatro apoios com mãos na nuca"
  ];
  for (const name of reviewed) {
    const start = html.indexOf('["' + name + '","');
    assert.ok(start >= 0, "exercício ausente: " + name);
    const end = html.indexOf('"]', start);
    assert.ok(end > start, "descrição ausente: " + name);
    const tuple = html.slice(start, end + 2);
    assert.ok(tuple.length >= 100, "instrução específica ausente: " + name);
    assert.doesNotMatch(tuple, /Escolha ritmo leve|Use resistência adequada e ancoragem segura|Faça movimentos suaves, sem apertar ao máximo/);
  }
});

test("o registro de treino valida séries, repetições e carga", () => {
  assert.match(html, /function saveWorkout\(\)/);
  assert.match(html, /sets<1\|\|sets>20/);
  assert.match(html, /reps<1\|\|reps>100/);
});

test("a câmera fica dentro do treino e é solicitada ao iniciar a sessão", () => {
  assert.match(html, /id="trainingCamera"/);
  assert.doesNotMatch(html, /id="camera"/);
  assert.match(html, /async function startVirtualTraining\(\)[\s\S]{0,500}startMastriaCamera\(\)/);
  assert.match(html, /function stopMastriaCamera/);
  assert.match(html, /getUserMedia/);
  assert.match(html, /window\.isSecureContext/);
  assert.match(html, /visibilitychange/);
  assert.doesNotMatch(html, /onclick=["'][^"']*startMastriaCamera/);
});

test("a parceria entre Mastria e HeroesFit é apresentada claramente na página inicial", () => {
  assert.match(html, /ALIANÇA DE MOVIMENTO, SAÚDE E DESEMPENHO/);
  assert.match(html, /MASTRIA/);
  assert.match(html, /HEROESFIT/);
  assert.match(html, /a HeroesFit fortalece a jornada de treino/);
  assert.match(html, /a Mastria Massoterapia agrega cuidado corporal/);
});

test("a câmera fica no topo do treino e o avatar aparece ao lado em telas móveis", () => {
  assert.match(html, /training-live-top/);
  assert.match(html, /training-live-grid/);
  assert.match(html, /training-live-camera/);
  assert.match(html, /training-live-avatar/);
  assert.match(html, /ANATOMIA MUSCULAR/);
  assert.equal((html.match(/id="mastriaVideo"/g) || []).length, 1);
  assert.equal((html.match(/id="mastriaCanvas"/g) || []).length, 1);
  assert.match(html, /mastriaFacing='user'/);
});

test("o avatar acompanha famílias de movimento e todos os 170 exercícios têm classificação", () => {
  assert.match(html, /function exerciseMotionMeta\(e\)/);
  assert.match(html, /function setAvatarMovement\(meta\)/);
  assert.match(html, /setAvatarMovement\(motion\)/);
  const first = html.indexOf("const exercises=[");
  const extraStartMarker = html.indexOf("const extraExercises=[", first);
  const firstEnd = html.lastIndexOf("];", extraStartMarker);
  const extraStart = extraStartMarker + "const extraExercises=[".length;
  const extraEnd = html.indexOf("];", extraStart);
  assert.ok(first >= 0 && firstEnd > first && extraEnd > extraStart);
  const source = html.slice(first, firstEnd) + html.slice(extraStart, extraEnd);
  const entries = [...source.matchAll(/\["([^"]+)","([^"]+)","([^"]*)"\]/g)];
  assert.equal(entries.length, 170);
  assert.equal(new Set(entries.map(entry => entry[1])).size, 170, "há nomes duplicados no catálogo");
  assert.equal(new Set(entries.map(entry => entry[3])).size, 170, "há orientações completas duplicadas");
  for (const entry of entries) {
    assert.match(entry[3], /respir|inspir|expire|solte o ar/i, "orientação respiratória ausente em " + entry[1]);
    assert.match(entry[3], /\d/, "dose ou tempo numérico ausente em " + entry[1]);
  }
  const fnSource = html.match(/function exerciseMotionMeta\(e\)\{[\s\S]*?\n\}/)?.[0];
  assert.ok(fnSource, "mapa de movimentos ausente");
  const classify = vm.runInNewContext("(" + fnSource + ")");
  const allowed = new Set(["squat","hinge","bridge","calf","push","row","raise","curl","triceps","march","walk","core","hip","mobility","neutral"]);
  const unclassified = entries.filter(entry => classify([entry[1], entry[2], ""]).move === "neutral").map(entry => entry[1]);
  assert.deepEqual(unclassified, [], "exercícios sem família de movimento específica");
  for (const entry of entries) {
    const meta = classify([entry[1], entry[2], ""]);
    assert.ok(allowed.has(meta.move), "movimento inválido em " + entry[1]);
    assert.ok(meta.label && meta.muscles && meta.cue, "orientação incompleta em " + entry[1]);
    assert.match(html, new RegExp("move-" + meta.move));
  }
  assert.equal(classify(["Agachamento com peso corporal","Membros inferiores"]).move, "squat");
  assert.equal(classify(["Remada com elástico","Costas"]).move, "row");
  assert.equal(classify(["Ponte de quadril","Quadril"]).move, "bridge");
  assert.equal(classify(["Bird-dog","Tronco"]).move, "core");
});

test("a professora 3D Mastria é construída no próprio aplicativo e articulada por movimento", () => {
  assert.match(html, /id="mastria3DCanvas"/);
  assert.match(html, /function buildMastriaTeacher\s*\(/);
  assert.match(html, /window\.mastria3DReady\s*=\s*true/);
  assert.match(html, /window\.setMastria3DExercise/);
  assert.match(html, /function pose\(t\)/);
  assert.doesNotMatch(html, /innerscene\.com\/api\/library/);
});

test("o painel administrativo cria e publica treinos locais para a tela inicial", () => {
  for (const item of ["function showAdmin()", "function adminAddExercise()", "function adminSavePlan()", "function renderAdmin()", "function renderUserPlans()", "localStorage"]) {
    assert.ok(html.includes(item), "recurso ausente: " + item);
  }
  assert.match(html, /sincronização entre aparelhos exige autenticação e banco de dados/i);
});

test("o assistente usa o serviço seguro sem inserir chave secreta no navegador", () => {
  assert.match(html, /fetch\(['"]\/api\/chat['"]/);
  assert.match(html, /OPENAI_API_KEY/);
  assert.doesNotMatch(html, /sk-[A-Za-z0-9]{20,}/);
});

test("o arquivo da API usa método POST, valida a entrada e não armazena conversas", () => {
  const api = fs.readFileSync("api/chat.js", "utf8");
  new vm.Script(api, { filename: "api/chat.js" });
  assert.match(api, /req\.method !== "POST"/);
  assert.match(api, /message\.length > 2000/);
  assert.match(api, /api\.openai\.com\/v1\/responses/);
  assert.match(api, /store: false/);
  assert.match(api, /process\.env\.OPENAI_API_KEY/);
});


test("os exercícios específicos de ombros, peito, costas e bíceps têm instruções específicas", () => {
  const expected = [
    ["Ombros", ["Elevação frontal curta com polegares para cima", "Rotação externa de ombro com cotovelo apoiado", "Deslizamento de braços em diagonal na parede", "Flexão de ombro com bastão em decúbito dorsal"]],
    ["Peito", ["Supino com elástico sentado"]],
    ["Peito e braços", ["Flexão de braços no solo com joelhos apoiados"]],
    ["Peito e ombros", ["Adução horizontal de ombro com faixa elástica"]],
    ["Costas", ["Puxada diagonal com elástico leve"]],
    ["Ombros e costas", ["Elevação escapular com halteres leves"]],
    ["Ombros", ["Rotação interna de ombro com faixa elástica leve"]],
    ["Bíceps", ["Rosca direta com faixa elástica leve", "Rosca alternada sentada sem impulso", "Rosca isométrica contra a outra mão", "Rosca concentrada sentada", "Rosca martelo cruzada", "Rosca inversa com halteres leves", "Rosca unilateral com elástico sentado", "Rosca com costas apoiadas na parede", "Rosca supinada com pausa no meio", "Rosca alternada com descida lenta"]]
  ];
  for (const [group, names] of expected) for (const name of names) {
    const start = html.indexOf('["' + name + '","' + group + '","');
    assert.ok(start >= 0, "exercício ausente ou grupo incorreto: " + name);
    const end = html.indexOf('"]', start);
    const tuple = html.slice(start, end + 2);
    assert.ok(tuple.length > 150, "orientação curta: " + name);
    assert.match(tuple, /Faça|Repita|sustente|Segure/i, "faltou dose ou tempo em " + name);
    assert.match(tuple, /devagar|lentamente|controlad|sem /i, "faltou orientação de controle ou cuidado em " + name);
  }
});
