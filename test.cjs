const assert = require("node:assert/strict")
const { POST } = require("./.test/api/lead/route.js")
const lead = {empresa:"Exemplo",responsavel:"Teste",cargo:"Financeiro",cnpj:"11.222.333/0001-81",
  whatsapp:"11999999999",email:"teste@example.org",contratos:"1 a 3",notas:"Até 10",termos:"1.0",consentimento:"on"}
async function send(fields={},ip="local") {
  return (await POST(new Request("http://localhost/api/lead", {method:"POST",
    headers:{"content-type":"application/json","x-real-ip":ip},body:JSON.stringify({...lead,...fields})}))).status
}
async function test(){
  assert.equal(await send({termos:undefined},"terms"),400)
  assert.equal(await send({termos:"0.9"},"terms"),400)
  assert.equal(await send({consentimento:undefined},"terms"),400)
  delete process.env.RESEND_API_KEY
  assert.equal(await send(),503)
  for(const invalid of [{cnpj:"11111111111111"},{cnpj:"11222333000180"},{consentimento:""},{email:"x"},{whatsapp:"123"}])
    assert.equal(await send(invalid,"bad"),400)
  assert.equal(await send({},"bad"),429)
  Object.assign(process.env,{RESEND_API_KEY:"mock",FROM_EMAIL:"from@example.org",LEADS_EMAIL:"to@example.org"})
  global.fetch = async () => Response.json({error:"mock"},{status:422})
  assert.equal(await send(),502)
  let key
  global.fetch = async (_,options) => {
    assert.equal(JSON.parse(options.body).to, "to@example.org")
    assert.match(JSON.parse(options.body).text, /v1\.0 aceitos/)
    const current = options.headers["Idempotency-Key"]
    assert.ok(current)
    if (key) assert.equal(current,key)
    key=current
    return Response.json({id:"mock"})
  }
  assert.equal(await send(),200)
  assert.equal(await send(),200)
  console.log("OK")
}
test().catch(e=>{console.error(e);process.exitCode=1})
