/**
 * Prende as últimas palavras de cada parágrafo com espaço fixo, para nenhum texto
 * terminar com uma palavra sozinha na última linha. As outras linhas quebram no fim
 * natural da coluna: equilibrar pelo CSS encurtava linhas no meio do parágrafo.
 */
export const onRequest = async (_, next) => {
  const resposta = await next();
  if (!resposta.headers.get('content-type')?.includes('text/html')) return resposta;
  const html = (await resposta.text()).replace(/<(p|dd|li)(\s[^>]*)?>([^<]+)<\/\1>/g, (_m, tag, attrs = '', texto) => {
    const palavras = texto.trim().split(/\s+/);
    if (palavras.length < 5) return _m;
    const n = 2;
    return `<${tag}${attrs}>${[...palavras.slice(0, -n), palavras.slice(-n).join('\u00a0')].join(' ')}</${tag}>`;
  });
  return new Response(html, { status: resposta.status, headers: resposta.headers });
};
