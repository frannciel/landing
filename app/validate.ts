function validCnpj(value: string) {
  const id = value.toUpperCase().replace(/[./-]/g, "")
  if (!/^[A-Z0-9]{12}\d{2}$/.test(id) || /^(.)\1+$/.test(id)) return false
  for (const length of [12, 13]) {
    let sum = 0
    for (let i = 0; i < length; i++) {
      sum += (id.charCodeAt(i) - 48) * (2 + (length - i - 1) % 8)
    }
    if ((sum % 11 < 2 ? 0 : 11 - sum % 11) !== Number(id[length])) return false
  }
  return true
}

export function validate(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return "Dados inválidos."
  const raw = input as Record<string, unknown>
  const field = (key: string) => typeof raw[key] === "string" ? raw[key].trim() : ""
  if (raw.termos !== "1.0") return "Confirme o aceite dos Termos de Uso."
  if (raw.website || raw.consentimento !== "on") return "Confirme a autorização de contato."
  for (const [key, label] of Object.entries({empresa:"a empresa", responsavel:"o responsável", cargo:"o cargo"})) {
    if (!field(key) || field(key).length > 150 || /[\r\n]/.test(field(key))) return "Informe " + label + " em até 150 caracteres."
  }
  if (field("cnpj").length > 18 || !validCnpj(field("cnpj"))) return "Confira o CNPJ e seus dígitos verificadores."
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(field("email")) || field("email").length > 254) return "Confira o e-mail corporativo."
  const phone = field("whatsapp").replace(/[ ().-]/g, "")
  if (!/^(?:\+?55)?[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(phone)) return "Informe um telefone com DDD."
  if (!["1 a 3","4 a 10","11 a 30","Mais de 30"].includes(field("contratos")) ||
      !["Até 10","11 a 30","31 a 100","Mais de 100"].includes(field("notas"))) return "Selecione as faixas de contratos e notas."
  if (field("dificuldade").length > 1000) return "Use até 1.000 caracteres na descrição."
  return ""
}

