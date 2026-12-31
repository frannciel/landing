import { confirmation } from "./confirmation"
import { createHash } from "node:crypto"
import { validate } from "../../validate"

const attempts = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (attempts.get(ip) || []).filter(time => now - time < 60000)
  if (recent.length >= 5) return true
  if (attempts.size >= 10000) attempts.delete(attempts.keys().next().value!)
  attempts.set(ip, [...recent, now])
  return false
}

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ok:false}, {status})
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415)
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403)
  const ip = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-real-ip") || "local"
  if (limited(ip)) return fail(429)
  const reader = request.body?.getReader()
  if (!reader) return fail(400)
  let data
  try {
    const chunks = []
    let size = 0
    while (true) {
      const {done, value} = await reader.read()
      if (done) break
      size += value.length
      if (size > 16384) { await reader.cancel(); return fail(413) }
      chunks.push(value)
    }
    data = JSON.parse(Buffer.concat(chunks).toString())
  } catch { return fail(400) }
  if (validate(data)) return fail(400)
  const { RESEND_API_KEY: key, LEADS_EMAIL: to, FROM_EMAIL: from } = process.env
  if (!key || !to || !from) return fail(503)
  const labels = {empresa:"Empresa",cnpj:"CNPJ",responsavel:"Responsável",cargo:"Cargo",email:"E-mail",
    whatsapp:"WhatsApp",contratos:"Contratos federais",notas:"Notas por mês",dificuldade:"Dificuldade"}
  const fields = Object.entries(labels).map(([name,label]) => {
    const value = typeof data[name] === "string" ? data[name].trim() : ""
    return label + ": " + (value || "Não informada")
  })
  const email = data.email.trim()
  const internal = {from,to,reply_to:email,subject:"RecebeGov | Nova candidatura ao pré-lançamento",
    text:[...fields,"Termos de Uso do RecebeGov v1.0 aceitos.","Autorização para análise da inscrição e contato sobre o pré-lançamento confirmada.","Situação inicial: aguardando análise."].join("\n")}
  const body = JSON.stringify([
    internal,
    {from, to:email, ...confirmation(data.responsavel.trim(), data.empresa.trim())}
  ])
  try {
    const result = await fetch("https://api.resend.com/emails/batch", {
      method:"POST", body, signal:AbortSignal.timeout(10000),
      headers:{"Content-Type":"application/json",Authorization:"Bearer " + key,
        "Idempotency-Key":createHash("sha256").update(body).digest("hex")}
    })
    if (!result.ok) return fail(502)
    const sent = (await result.json()).data
    if (!Array.isArray(sent) || sent.length !== 2 || !sent.every(item => item?.id)) return fail(502)
    return Response.json({ok:true})
  } catch { return fail(502) }
}
