import medidas from './fotos.json';

/** Lista de versões da foto para o navegador escolher. Vazio quando não há versões. */
export const versoes = (src) =>
  (medidas[src] ?? []).map((l) => `${src.replace(/\/([^/]+)\.jpg$/, '/w/$1')}-${l}.webp ${l}w`).join(', ');

/** Largura da foto na coluna direita do computador. */
export const NA_COLUNA = '(min-width: 901px) 57vw, 100vw';
/** Foto que cobre a tela inteira: em janela alta ela é mais larga que a tela. */
export const TELA_CHEIA = '(min-width: 901px) max(100vw, 150vh), 100vw';
