// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sobrearede.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'gl',
    locales: ['gl', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'gl',
        locales: {
          gl: 'gl-ES',
          es: 'es-ES',
        },
      },
    }),
  ],
});
