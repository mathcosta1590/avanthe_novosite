/** Rolagem suavizada das etapas da home: progresso de 0 a 1 da seção na tela. */
export function aoRolar(secao, medir, desenhar) {
  let atual = null;
  let raf = null;
  let ultimo = 0;
  const passo = (t) => {
    const alvo = Math.min(1, Math.max(0, medir(secao.getBoundingClientRect())));
    const dt = Math.min(64, t - ultimo || 16);
    ultimo = t;
    atual = atual === null ? alvo : atual + (alvo - atual) * (1 - Math.exp(-dt / 110));
    if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
    desenhar(atual);
    raf = atual === alvo ? null : requestAnimationFrame(passo);
  };
  const pedir = () => {
    if (raf === null) {
      ultimo = performance.now();
      raf = requestAnimationFrame(passo);
    }
  };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', () => {
    desenhar(atual ?? 0);
    pedir();
  });
  pedir();
}

export const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
