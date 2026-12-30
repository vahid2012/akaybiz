// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://akaybiz.ir',
  integrations: [sitemap({ filter: (page) => !decodeURI(new URL(page).pathname).startsWith('/تور-تجاری-') })],
  trailingSlash: 'ignore',
});
