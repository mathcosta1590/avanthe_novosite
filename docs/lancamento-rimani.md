# Lançamento da Rimani

No ar desde 29/12/2026. O Netlify `construtorarimani` publica o branch `em-breve`, que recebe o conteúdo de `claude/rimani`. O branch `main` continua sendo o site da Avanthe, ainda sem redirecionamento.

1. Domínio `construtorarimani.com.br` como principal do site publicado.
2. `avanthe.com.br` e `www` redirecionam página a página, com 301, mantendo o caminho. Os endereços das páginas não mudaram:

   ```
   http://avanthe.com.br/*       https://construtorarimani.com.br/:splat  301!
   https://avanthe.com.br/*      https://construtorarimani.com.br/:splat  301!
   http://www.avanthe.com.br/*   https://construtorarimani.com.br/:splat  301!
   https://www.avanthe.com.br/*  https://construtorarimani.com.br/:splat  301!
   ```
3. Preservar os registros MX de `avanthe.com.br`, para o e-mail antigo continuar chegando.
4. Conferir se `contato@construtorarimani.com.br` recebe mensagens.
5. Tag do Google Ads: hoje entra fora do código. Levar para `src/data/site.js`, com o ID e o rótulo reais, e testar a conversão do WhatsApp e do formulário.
6. Atualizar o endereço final dos anúncios.
7. Search Console: cadastrar o domínio novo e usar a ferramenta de mudança de endereço. Manter os redirecionamentos por pelo menos um ano.
8. Razão social em `src/data/site.js` quando a alteração contratual sair.

- [x] Retrato do Matheus na página Sobre (`retrato` em `site.responsible`).
- [ ] Autorização da Ruffino para fotos com funcionários.
- [ ] Enviar um pedido real por cada formulário no site publicado e confirmar que o aviso chega.
- [ ] Abrir no iPhone (Safari) e num Android: menu, animação das etapas, formulário e botão do WhatsApp.
- [ ] Rodar o PageSpeed Insights e o teste de resultados avançados do Google no endereço publicado.
- [ ] Atualizar o Perfil da Empresa no Google com o nome, o site e o telefone novos.
- [ ] Aviso de cookies antes de ligar Google Ads e Analytics, se for usar medição com cookies.
