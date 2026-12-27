import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://khuonglnguyen.github.io',
  integrations: [sitemap()],
});
