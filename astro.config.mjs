import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://construtorarimani.com.br',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // O CSS vai dentro da página: é pequeno e evita uma espera antes da primeira pintura.
    inlineStylesheets: 'always',
  },
});
