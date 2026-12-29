# Lançamento da Rimani

Nada disto foi feito ainda. O branch `main` continua sendo o site da Avanthe.

1. Domínio `construtorarimani.com.br` como principal do site publicado.
2. `avanthe.com.br` e `www` redirecionam página a página, com 301, mantendo o caminho. Os endereços das páginas não mudaram:

   ```
   http://avanthe.com.br/*       https://construtorarimani.com.br/:splat  301!
   https://avanthe.com.br/*      https://construtorarimani.com.br/:splat  301!
   http://www.avanthe.com.br/*   https://construtorarimani.com.br/:splat  301!
   https://www.avanthe.com.br/*  https://construtorarimani.com.br/:splat  301!
   ```
3. Preservar os registros MX de `avanthe.com.br`, para o e-mail antigo continuar chegando.
4. Conferir se `contato@construtorarimani.com.br` recebe mensagens e se `@construtorarimani` existe.
5. Tag do Google Ads: hoje entra fora do código. Levar para `src/data/site.js`, com o ID e o rótulo reais, e testar a conversão do WhatsApp e do formulário.
6. Atualizar o endereço final dos anúncios.
7. Search Console: cadastrar o domínio novo e usar a ferramenta de mudança de endereço. Manter os redirecionamentos por pelo menos um ano.
8. Razão social em `src/data/site.js` quando a alteração contratual sair.

- [ ] Retrato do Matheus na página Sobre (hoje mostra "Espaço do retrato"): preencher `retrato` em `site.responsible`.
- [ ] Autorização da Ruffino para fotos com funcionários.
- [ ] Apagar `src/pages/home-proposta.astro` (se a proposta for aprovada, ela substitui a `index.astro`).
