"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/checkout/create.js");

function responseMock() {
  return {
    code: 200, headers: {}, payload: null,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    json(payload) { this.payload = payload; return this; }
  };
}

test("cria pedido pendente e monta URL do Checkout usando o ID retornado pelo Asaas Sandbox", async () => {
  const names = ["SUPABASE_URL","SUPABASE_SERVICE_ROLE_KEY","ASAAS_API_KEY","ASAAS_ENVIRONMENT","APP_BASE_URL","MASTRIA_PRODUCT_PRICE"];
  const previous = Object.fromEntries(names.map(name => [name, process.env[name]]));
  const oldFetch = global.fetch;
  for (const [name,value] of Object.entries({
    SUPABASE_URL:"https://mastria-test.supabase.co",
    SUPABASE_SERVICE_ROLE_KEY:"service-test",
    ASAAS_API_KEY:"asaas-test",
    ASAAS_ENVIRONMENT:"sandbox",
    APP_BASE_URL:"https://mastria.example",
    MASTRIA_PRODUCT_PRICE:"197.00"
  })) process.env[name]=value;
  const calls=[];
  global.fetch=async (url,options={})=>{
    calls.push({url,options});
    if(url.includes("/rest/v1/mastria_orders")&&options.method==="POST")
      return {ok:true,status:201,text:async()=>JSON.stringify([{id:"order-1"}])};
    if(url==="https://api-sandbox.asaas.com/v3/checkouts")
      return {ok:true,status:200,json:async()=>({id:"checkout-123"})};
    if(url.includes("/rest/v1/mastria_orders")&&options.method==="PATCH")
      return {ok:true,status:204,text:async()=>""};
    throw new Error("fetch inesperado: "+url);
  };
  try {
    const res=responseMock();
    await handler({method:"POST",body:{name:"Aluno Teste",email:"aluno@example.com",productCode:"mastria_ai_aluno"}},res);
    assert.equal(res.code,200);
    assert.equal(res.payload.checkoutUrl,"https://sandbox.asaas.com/checkoutSession/show?id=checkout-123");
    assert.ok(calls.some(call=>call.url==="https://api-sandbox.asaas.com/v3/checkouts"));
    const asaasCall=calls.find(call=>call.url==="https://api-sandbox.asaas.com/v3/checkouts");
    const body=JSON.parse(asaasCall.options.body);
    assert.deepEqual(body.billingTypes,["PIX","CREDIT_CARD"]);
    assert.deepEqual(body.chargeTypes,["DETACHED"]);
    assert.equal(body.minutesToExpire,1440);
  } finally {
    global.fetch=oldFetch;
    for(const name of names){if(previous[name]===undefined)delete process.env[name];else process.env[name]=previous[name];}
  }
});
