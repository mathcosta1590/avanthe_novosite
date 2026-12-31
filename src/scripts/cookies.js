/**
 * Escolha de cookies: mostra o aviso, guarda a resposta e avisa o Google.
 *
 * A chave é lida também em Analytics.astro, antes de as tags carregarem.
 */
export const CHAVE = 'rimani:cookies';

function lerEscolha() {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

/** Apaga o que as tags do Google já gravaram, para o "Rejeitar" valer na hora. */
function apagarCookiesDoGoogle() {
  const dominio = location.hostname.replace(/^www\./, '');
  document.cookie.split(';').forEach((par) => {
    const nome = par.split('=')[0].trim();
    if (!/^(_ga|_gcl|_gac)/.test(nome)) return;
    ['', `;domain=${dominio}`, `;domain=.${dominio}`].forEach((d) => {
      document.cookie = `${nome}=;path=/;max-age=0${d}`;
    });
  });
}

export function initCookies() {
  const aviso = document.querySelector('[data-cookies]');
  if (!aviso) return;

  /* A altura da faixa vai para --aviso, e o pé das capas sobe essa medida. */
  const medir = () => document.documentElement.style.setProperty('--aviso', `${aviso.offsetHeight}px`);
  const mostrar = (sim) => {
    aviso.hidden = !sim;
    medir();
  };
  addEventListener('resize', medir);

  aviso.querySelectorAll('[data-cookies-escolha]').forEach((botao) => {
    botao.addEventListener('click', () => {
      const valor = botao.dataset.cookiesEscolha;
      try {
        localStorage.setItem(CHAVE, valor);
      } catch {
        /* Sem armazenamento, a escolha vale só nesta página. */
      }
      window.gtag?.('consent', 'update', {
        ad_storage: valor,
        ad_user_data: valor,
        ad_personalization: valor,
        analytics_storage: valor,
      });
      if (valor === 'denied') apagarCookiesDoGoogle();
      mostrar(false);
    });
  });

  document.querySelectorAll('[data-cookies-abrir]').forEach((botao) => {
    botao.addEventListener('click', () => {
      mostrar(true);
      aviso.querySelector('button')?.focus();
    });
  });

  if (!lerEscolha()) mostrar(true);
}
