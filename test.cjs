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
  global.fetch = async () => Response.json({data:[{id:"internal"}]})
  assert.equal(await send({}, "partial"),502)
  const batches = []
  global.fetch = async (url,options) => {
    batches.push({url, key:options.headers["Idempotency-Key"], messages:JSON.parse(options.body)})
    return Response.json({data:[{id:"internal"},{id:"confirmation"}]})
  }
  const fields = {responsavel:"Ana <Silva>",empresa:"Lima & Filhos",dificuldade:"Relato privado"}
  assert.equal(await send(fields),200)
  assert.equal(await send(fields),200)
  assert.equal(batches.length,2)
  assert.equal(batches[0].url,"https://api.resend.com/emails/batch")
  assert.ok(batches[0].key)
  assert.equal(batches[0].key,batches[1].key)
  assert.equal(batches[0].messages.length,2)
  const [team, client] = batches[0].messages
  assert.equal(team.to,"to@example.org")
  assert.equal(team.reply_to,lead.email)
  assert.match(team.text,/v1\.0 aceitos/)
  assert.match(team.text,/Relato privado/)
  assert.equal(client.to,lead.email)
  assert.equal(client.reply_to,"gestao.maker.comercial@gmail.com")
  assert.equal(client.subject,"Recebemos sua inscrição para o pré-lançamento do RecebeGov!")
  assert.ok(client.text.includes(fields.responsavel) && client.text.includes(fields.empresa))
  assert.match(client.html,/Ana &lt;Silva&gt;/)
  assert.match(client.html,/Lima &amp; Filhos/)
  for(const body of [client.text,client.html]){
    assert.match(body,/acesso está em análise/)
    assert.doesNotMatch(body,/fase beta|O que acontece agora/)
    assert.match(body,/acesso antecipado e gratuito à plataforma/)
    assert.doesNotMatch(body,/programa piloto|30 dias|Relato privado/i)
    for(const value of [lead.cnpj,lead.whatsapp,team.to]) assert.ok(!body.includes(value))
  }
  console.log("OK")
}
test().catch(e=>{console.error(e);process.exitCode=1})
