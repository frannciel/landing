const contact = "gestao.maker.comercial@gmail.com"

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

export function confirmation(name: string, company: string) {
  const steps = [
    "✅ Inscrição recebida",
    "🔎 Análise do perfil da empresa — etapa atual",
    "📧 Comunicação do resultado da seleção",
    "🔐 Liberação do acesso para as empresas selecionadas"
  ]
  // Only escape interpolated text. Markup and links are fixed by the template.
  const content = [
    "<p>Olá, <strong>" + escapeHtml(name) + "</strong>!</p>",
    "<p>Agradecemos o interesse da <strong>" + escapeHtml(company) + "</strong> em participar do pré-lançamento do RecebeGov.</p>",
    "<p>Sua inscrição foi recebida com sucesso e <strong>sua solicitação de acesso está em análise pela nossa equipe.</strong></p>",
    "<p>Estamos avaliando o perfil das empresas interessadas de acordo com os critérios de participação e os objetivos desta fase de desenvolvimento e aprimoramento da plataforma.</p>",
    "<h2>O que acontece agora?</h2>",
    '<div style="padding:16px;background:#eff6ff;border-radius:10px">' +
      steps.map((step,i) => i < 2 ? "<strong>" + step + "</strong>" : step).join("<br>") + "</div>",
    "<p>Caso sua empresa seja selecionada, você receberá um novo e-mail com as informações de acesso e as orientações necessárias para iniciar a utilização da plataforma.</p>",
    "<h2>Uma oportunidade de construir conosco</h2>",
    "<p>O RecebeGov está em sua fase beta, e queremos contar com empresas que vivenciam diariamente os desafios da gestão de recebimentos de contratos públicos.</p>",
    "<p>As empresas selecionadas terão <strong>acesso antecipado e gratuito à plataforma</strong>, antes do lançamento comercial, sem compromisso de contratação.</p>",
    "<p>Além de conhecer a solução em primeira mão, sua empresa terá a oportunidade de contribuir diretamente para a evolução do RecebeGov, compartilhando experiências, avaliações e sugestões de melhorias.</p>",
    "<p><strong>Sua participação poderá ajudar a definir os próximos passos da nossa plataforma.</strong></p>",
    '<p>Em caso de dúvidas, entre em contato conosco pelo e-mail <a href="mailto:' + contact + '">' + contact + "</a>.</p>",
    "<p>Agradecemos pela confiança e esperamos ter sua empresa conosco!</p>",
    "<p><strong>Equipe RecebeGov</strong><br>Gestão Maker Soluções e Negócios</p>"
  ].join("\n\n")
  return {
    subject: "Recebemos sua inscrição para o pré-lançamento do RecebeGov!",
    reply_to: contact,
    html: '<div lang="pt-BR" style="max-width:600px;margin:auto;font:16px/1.55 Arial,sans-serif;color:#173659;overflow-wrap:anywhere">' +
      '<div style="background:#092b52;color:white;padding:18px 24px;font-size:23px;font-weight:bold">Recebe<span style="color:#62d6ff">Gov</span></div>' +
      '<div style="padding:8px 20px">' + content + "</div></div>",
    text: content.replace(/<br>/g, "\n").replace(/<[^>]+>/g, "")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
  }
}
