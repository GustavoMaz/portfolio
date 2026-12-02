// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gustavomaz.dev.br',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
