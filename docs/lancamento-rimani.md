# Lançamento da Rimani

No ar desde 29/12/2026. O Netlify `construtorarimani` publica o branch `em-breve`, que recebe o conteúdo de `claude/rimani`. O branch `main` continua sendo o site da Avanthe, ainda sem redirecionamento.

1. Domínio `construtorarimani.com.br` como principal do site publicado.
2. `avanthe.com.br` redireciona página por página. Pronto no branch `claude/avanthe-redireciona` (netlify.toml). Matheus decidiu ativar só depois que o anúncio apontar para o site novo: aí é levar esse branch para `main`.
3. Preservar os registros MX de `avanthe.com.br`, para o e-mail antigo continuar chegando.
4. Conferir se `contato@construtorarimani.com.br` recebe mensagens.
5. Tag do Google Ads: no código desde 29/12/2026 (`src/data/site.js`), mesma conta e conversão do avanthe.com.br. Conta só o clique no WhatsApp; formulário não conta.
6. Atualizar o endereço final dos anúncios.
7. Search Console: cadastrar o domínio novo e usar a ferramenta de mudança de endereço. Manter os redirecionamentos por pelo menos um ano.
8. Razão social em `src/data/site.js` quando a alteração contratual sair.

- [x] Retrato do Matheus na página Sobre (`retrato` em `site.responsible`).
- [ ] Autorização da Ruffino para fotos com funcionários.
- [ ] Enviar um pedido real por cada formulário no site publicado e confirmar que o aviso chega.
- [ ] Abrir no iPhone (Safari) e num Android: menu, animação das etapas, formulário e botão do WhatsApp.
- [ ] Rodar o PageSpeed Insights e o teste de resultados avançados do Google no endereço publicado.
- [ ] Atualizar o Perfil da Empresa no Google com o nome, o site e o telefone novos.
- [x] Aviso de cookies e Google Analytics (G-VM8081K6HB), desde 31/12/2026. Antes do aceite, as tags rodam sem cookie.
