// Recebe os avisos (webhook) da Kirvano.
// URL: https://paolucrativorevitamulher.netlify.app/.netlify/functions/kirvano-webhook?token=SEU_TOKEN
// O token fica na variável de ambiente KIRVANO_WEBHOOK_TOKEN (Netlify > Site configuration > Environment variables).
// Não coloque o token no código: este repositório é público.

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  const esperado = process.env.KIRVANO_WEBHOOK_TOKEN;
  if (!esperado) {
    return { statusCode: 500, body: 'Token não configurado' };
  }
  if ((event.queryStringParameters || {}).token !== esperado) {
    return { statusCode: 401, body: 'Unauthorized' };
  }

  let dados;
  try {
    dados = JSON.parse(event.body || '{}');
  } catch (e) {
    return { statusCode: 400, body: 'JSON inválido' };
  }

  // Por enquanto só registra o evento (aparece em Netlify > Logs > Functions).
  // É aqui que entra o que você quiser: avisar no WhatsApp/Telegram, liberar acesso, registrar a venda...
  console.log('Webhook Kirvano recebido:', JSON.stringify(dados));

  return { statusCode: 200, body: 'ok' };
};
