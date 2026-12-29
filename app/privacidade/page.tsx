import Contato from "../Contato"

export const metadata = {
  title: "Política de Privacidade | RecebeGov",
  description: "Saiba como usamos os dados da inscrição no piloto do RecebeGov e como exercer seus direitos."
}

export default function Privacy() {
  return <main className="privacy terms">
    <a href="/">← Voltar ao RecebeGov</a>
    <h1>Política de Privacidade</h1>
    <p>Programa Piloto · Atualizada em <time dateTime="2026-12-29">29 de dezembro de 2026</time></p>
    <p>A <b>Gestão Maker Soluções e Negócios</b>, CNPJ 51.719.861/0001-65, é a controladora dos dados pessoais tratados neste site e na inscrição para o piloto do RecebeGov.</p>

    <h2>Quais dados usamos e por quê?</h2>
    <p>Com seu consentimento, usamos nome, cargo, e-mail e WhatsApp para identificar você e conversar sobre o piloto. Para avaliar a candidatura, analisamos o nome e o CNPJ da empresa, o volume de contratos e notas e a dificuldade relatada.</p>
    <p>O relato é opcional. Evite incluir dados sensíveis, informações de terceiros ou documentos sigilosos. Sem a autorização para análise e contato, não podemos processar a inscrição.</p>
    <p>Registramos o aceite dos termos e a autorização de contato. Para proteger o formulário contra envios abusivos, usamos o endereço IP para limitar tentativas, com base no nosso legítimo interesse em manter o serviço seguro.</p>

    <h2>Quem recebe os dados?</h2>
    <p>A Vercel hospeda o site e processa o envio. O Resend encaminha a inscrição à caixa de e-mail da equipe responsável pela seleção, hospedada no Zoho Mail. Esses serviços podem processar dados fora do Brasil. Nesses casos, aplicam-se as regras da LGPD sobre transferência internacional.</p>

    <h2>Por quanto tempo guardamos a inscrição?</h2>
    <p>Mantemos os dados durante a seleção e, se a empresa participar, pelo período necessário ao acompanhamento do piloto. Encerrada a finalidade, eliminamos ou anonimizamos os dados, salvo quando a lei autorizar ou exigir sua conservação.</p>

    <h2>Como exercer seus direitos?</h2>
    <p>Você pode solicitar confirmação do tratamento, acesso, correção e informações sobre compartilhamento. Também pode pedir anonimização, bloqueio, exclusão ou portabilidade nos casos previstos na <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">Lei Geral de Proteção de Dados Pessoais (LGPD)</a>.</p>
    <p>Para fazer um pedido ou revogar seu consentimento a qualquer momento, escreva gratuitamente para <Contato/>. Podemos solicitar informações para confirmar sua identidade. A revogação interrompe os contatos que dependem dessa autorização.</p>
    <p>Se a resposta não resolver sua solicitação, você também pode apresentar uma petição à ANPD.</p>
    <a href="/termos">Consultar os Termos de Uso</a>
  </main>
}
