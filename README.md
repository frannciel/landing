# RecebeGov

Use Node 22 ou 24. Execute npm ci e npm run dev. Para validar, use npm test e npm run build.

## Ativar a captação

Copie .env.example para .env.local para testes. Na Vercel, em Settings > Environment Variables, configure no ambiente desejado e faça um novo deploy.

- RESEND_API_KEY é a chave privada de envio do Resend.
- FROM_EMAIL é o remetente do domínio verificado no Resend.
- LEADS_EMAIL é a caixa que receberá as candidaturas.
O endereço público dos Termos de Uso e da Política de Privacidade está em app/Contato.tsx e é independente de LEADS_EMAIL.
- SITE_URL é a URL pública completa com https.

Nunca versione credenciais. Use caixa de teste em Preview. Envie uma candidatura autorizada e confira o evento de entrega no Resend e a mensagem na caixa. A API confirma a aceitação pelo provedor. A caixa de entrada registra data e conteúdo. Use marcadores para controlar o andamento. Não há banco de dados. O provedor recebe uma chave de idempotência para solicitações iguais. O limite de cinco tentativas por minuto vale por IP e instância. Configure também limitação distribuída no firewall da Vercel para POST /api/lead antes de campanhas.

Os dois painéis em public são ampliáveis. Para demonstrar a lista de contratos e o detalhamento, inclua capturas reais sem dados sensíveis.
