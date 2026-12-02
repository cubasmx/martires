// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://martiresmexicanos.com',
  build: { format: 'directory' },
  integrations: [
    // Genera /sitemap-index.xml + /sitemap-0.xml (robots.txt ya apunta a /sitemap.xml).
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      lastmod: new Date(),
    }),
  ],
});
