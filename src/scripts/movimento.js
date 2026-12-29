/**
 * Movimento do site.
 *
 * Os comportamentos que o site tem em comum, num arquivo só.
 *
 * Tudo aqui é desligado por `prefers-reduced-motion` e nada é obrigatório para
 * o site funcionar: sem JavaScript, o texto aparece, o cabeçalho fica fixo.
 */

const PARADO = window.matchMedia('(prefers-reduced-motion: reduce)');

/* -------------------------------------------------------------------------
   1. Linhas que sobem
   -------------------------------------------------------------------------

   Troca os nós de texto por palavras embrulhadas, sem tocar nas tags que já
   existem — o <strong> do título continua de pé. A quebra de linha é lida do
   navegador depois do layout, então o efeito acompanha qualquer largura.

   Só em título: quebrar o corpo do texto em palavras atrapalha a seleção com
   o mouse e a cópia.
   ------------------------------------------------------------------------- */

function empalavrar(el) {
  const palavras = [];
  const andar = (no) => {
    [...no.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        if (!n.textContent.trim()) return;
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const w = document.createElement('span');
          w.className = 'palavra';
          const i = document.createElement('i');
          i.textContent = t;
          w.appendChild(i);
          frag.appendChild(w);
          palavras.push(w);
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === Node.ELEMENT_NODE && !n.classList.contains('palavra')) {
        andar(n);
      }
    });
  };
  andar(el);
  return palavras;
}

function linhasQueSobem() {
  const alvos = [...document.querySelectorAll('[data-subir]')];
  if (!alvos.length) return;

  if (PARADO.matches) {
    alvos.forEach((el) => el.setAttribute('data-subiu', ''));
    return;
  }

  alvos.forEach((el) => {
    const palavras = empalavrar(el);
    let topo = null;
    let linha = -1;
    let naLinha = 0;
    palavras.forEach((w) => {
      const t = Math.round(w.offsetTop);
      if (t !== topo) {
        topo = t;
        linha += 1;
        naLinha = 0;
      }
      w.style.setProperty('--atraso', `${linha * 95 + naLinha * 14}ms`);
      naLinha += 1;
    });
  });

  const revelar = (el) => el.setAttribute('data-subiu', '');
  const pendentes = () => alvos.filter((el) => !el.hasAttribute('data-subiu'));

  // Primeira passada síncrona: o que já está na tela nunca fica em branco.
  const varrer = () => {
    const limite = window.innerHeight * 0.92;
    pendentes().forEach((el) => {
      if (el.getBoundingClientRect().top < limite) revelar(el);
    });
  };
  varrer();

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          revelar(e.target);
          obs.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    pendentes().forEach((el) => obs.observe(el));
  }

  // Rede de segurança: nada fica preso invisível se o observador falhar.
  window.setTimeout(() => alvos.forEach(revelar), 2500);
}

/* -------------------------------------------------------------------------
   2. Cabeçalho que se recolhe
   -------------------------------------------------------------------------

   Descendo, sai da frente e devolve a tela ao conteúdo. Subindo, volta na
   hora, porque quem sobe quer navegar. Não se esconde com o menu do celular
   aberto, nem perto do topo.
   ------------------------------------------------------------------------- */

/* O cabeçalho é transparente: a marca e o menu mudam de cor conforme o que
   passa embaixo. O botão fixo segue a mesma leitura. */
function tomDoCabecalho() {
  const flutuantes = document.querySelectorAll('[data-cabecalho], [data-fixo]');
  const faixas = [...document.querySelectorAll('main > section, .pagina > section, .pf > section, .site-footer')];
  if (!flutuantes.length || !faixas.length) return;

  const escura = (el) => {
    const [r, g, b, a = 1] = getComputedStyle(el).backgroundColor.match(/[\d.]+/g).map(Number);
    return a > 0 && 0.3 * r + 0.59 * g + 0.11 * b < 90;
  };
  const altura = (el) => (el.matches('[data-cabecalho]') ? 40 : window.innerHeight - 50);
  let raf = null;
  const ler = () => {
    raf = null;
    flutuantes.forEach((el) => {
      const y = altura(el);
      const faixa = faixas.find((f) => {
        const { top, bottom } = f.getBoundingClientRect();
        return top <= y && bottom > y;
      });
      if (faixa && escura(faixa)) el.setAttribute('data-tom', 'escuro');
      else el.removeAttribute('data-tom');
      el.toggleAttribute('data-metade', !!faixa?.matches('[data-metade]'));
      el.toggleAttribute('data-sobre-foto', !!faixa?.matches('.capa, .abertura'));
    });
  };
  const pedir = () => {
    if (raf === null) raf = requestAnimationFrame(ler);
  };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  ler();
}

function cabecalhoQueRecolhe() {
  const cab = document.querySelector('[data-cabecalho]');
  if (!cab || PARADO.matches) return;

  let ultimo = window.scrollY;
  let raf = null;

  const avaliar = () => {
    raf = null;
    const y = window.scrollY;
    const menuAberto = document.querySelector('[data-nav-panel]:not([hidden])');

    cab.toggleAttribute('data-compacto', y > 24);

    if (menuAberto) {
      cab.removeAttribute('data-oculto');
    } else if (y > cab.offsetHeight * 1.8 && y > ultimo + 4) {
      cab.setAttribute('data-oculto', '');
    } else if (y < ultimo - 4 || y <= 24) {
      cab.removeAttribute('data-oculto');
    }
    ultimo = y;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (raf === null) raf = requestAnimationFrame(avaliar);
    },
    { passive: true }
  );
  avaliar();
}

/* -------------------------------------------------------------------------
   4. Etapas acendendo em ordem
   -------------------------------------------------------------------------

   A régua de cada etapa é a trilha: a linha corre sobre ela e a etapa só ganha
   cor quando a linha chega. Uma de cada vez — o que o efeito conta é a ordem
   do processo, não a chegada do bloco na tela.

   O escurecimento das etapas que ainda não acenderam para em 42% de opacidade:
   abaixo disso o texto deixa de ser legível para quem quiser ler fora de
   ordem, e isso não é enfeite, é conteúdo.
   ------------------------------------------------------------------------- */

function etapasEmOrdem() {
  const listas = [...document.querySelectorAll('[data-etapas]')];
  if (!listas.length || PARADO.matches) return;

  const acender = (lista) => {
    const itens = [...lista.querySelectorAll('[data-etapa]')];
    lista.setAttribute('data-andou', '');
    // deixa o navegador aplicar a opacidade de repouso antes de começar
    requestAnimationFrame(() => {
      lista.setAttribute('data-andando', '');
      itens.forEach((li, i) => {
        window.setTimeout(() => li.setAttribute('data-aceso', ''), i * 420 + 180);
      });
    });
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          acender(e.target);
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.3 }
    );
    listas.forEach((l) => obs.observe(l));
    window.setTimeout(() => listas.forEach(acender), 4000);
  } else {
    listas.forEach(acender);
  }
}

/* -------------------------------------------------------------------------
   6. Índice com fotos
   -------------------------------------------------------------------------
   A foto acompanha o item apontado e fica nele até outro ser apontado.
   ------------------------------------------------------------------------- */

function indicesComFotos() {
  document.querySelectorAll('[data-indice]').forEach((indice) => {
    const itens = [...indice.querySelectorAll('li')];
    const fotos = [...indice.querySelectorAll('[data-fotos] img')];
    itens.forEach((li, i) => {
      const ativa = () => {
        if (li.hasAttribute('data-ativo')) return;
        // A anterior fica por baixo enquanto a nova entra.
        fotos.forEach((f) => f.toggleAttribute('data-antes', f.hasAttribute('data-ativo')));
        [itens, fotos].forEach((g) => g.forEach((e, j) => e.toggleAttribute('data-ativo', i === j)));
      };
      li.addEventListener('pointerenter', ativa);
      li.addEventListener('focusin', ativa);
    });
  });
}

/* Com uma chave no atributo, vale por visita, e não por página aberta. */
const lembrado = (chave) => {
  try {
    return !!chave && sessionStorage.getItem(`visto-${chave}`) === '1';
  } catch {
    return false;
  }
};
const guardar = (chave) => {
  try {
    if (chave) sessionStorage.setItem(`visto-${chave}`, '1');
  } catch {
    /* Sem armazenamento, só repete na próxima página. */
  }
};

/* Marca o elemento na primeira vez que ele aparece inteiro o bastante para ser lido. */
function vistosUmaVez() {
  const alvos = document.querySelectorAll('[data-visto-uma-vez]');
  if (!alvos.length || PARADO.matches || !('IntersectionObserver' in window)) return;
  document.documentElement.setAttribute('data-vivo', '');
  const obs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        obs.unobserve(e.target);
        guardar(e.target.dataset.vistoUmaVez);
        requestAnimationFrame(() => e.target.setAttribute('data-visto', ''));
      }),
    { threshold: 0.35 }
  );
  alvos.forEach((el) => {
    if (lembrado(el.dataset.vistoUmaVez)) el.setAttribute('data-ja-visto', '');
    else obs.observe(el);
  });
}

export function initMovimento() {
  vistosUmaVez();
  indicesComFotos();
  linhasQueSobem();
  tomDoCabecalho();
cabecalhoQueRecolhe();
  etapasEmOrdem();
}
