import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://steventomlinson.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Old Jekyll .html URLs are static redirect files in public/.
  redirects: {
    '/Full-Resume': '/resume/',
    // Product renamed from Pulso to Oficio (2026-12-17); posts already link to /pulso/.
    '/pulso': '/oficio/',
  },
});
