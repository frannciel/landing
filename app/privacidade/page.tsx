export const metadata = {title:"Política de Privacidade | RecebeGov"}
export default function Privacy() {
  const contact = process.env.PRIVACY_EMAIL
  return <main className="privacy">
    <a href="/">← Voltar ao RecebeGov</a>
    <h1>Política de Privacidade</h1>
    <p>A Gestão Maker Soluções e Negócios, CNPJ 51.719.861/0001-65, é responsável pelas inscrições no piloto do RecebeGov.</p>
    <h2>Como usamos seus dados</h2>
    <p>Com sua autorização, usamos nome, cargo, e-mail e WhatsApp para falar com você sobre o piloto. Avaliamos o perfil da empresa com base no CNPJ, nos volumes de contratos e notas e na dificuldade descrita. Evite incluir informações sigilosas no campo opcional.</p>
    <h2>Envio e armazenamento</h2>
    <p>A hospedagem processa a solicitação e o Resend encaminha a inscrição à caixa de e-mail da equipe. Usamos temporariamente o endereço IP para limitar tentativas de envio. A inscrição fica registrada por e-mail para seleção e acompanhamento do piloto.</p>
    <h2>Suas escolhas</h2>
    <p>Para consultar, corrigir ou excluir dados ou retirar a autorização de contato, {contact ? <a href={"mailto:"+contact}>escreva para {contact}</a> : "entre em contato com a Gestão Maker Soluções e Negócios ou responda ao e-mail da equipe do piloto"}.</p>
  </main>
}
