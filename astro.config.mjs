// Configuração geral do Astro.
// Documentação: https://docs.astro.build/en/reference/configuration-reference/
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Endereço público do site. Com um repositório chamado "geovaaraujo.github.io",
  // o GitHub Pages publica exatamente neste endereço (sem subpasta).
  // Se um dia você comprar um domínio, é só trocar aqui.
  site: 'https://geovaaraujo.github.io',

  // Sitemap: lista de todas as páginas para o Google (gera sitemap-index.xml no build).
  // As versões de cada página em pt, fr e en aparecem ligadas entre si.
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', fr: 'fr', en: 'en' },
      },
    }),
  ],
});
