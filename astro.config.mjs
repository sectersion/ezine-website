import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ezine.vaultless.dev',
  output: 'static',
  build: {
    format: 'directory',
  },
});
