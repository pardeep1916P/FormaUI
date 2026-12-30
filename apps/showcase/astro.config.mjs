import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pardeep1916p.github.io',
  base: '/forma-ui/',
  integrations: [react(), vue()],
  vite: {
    resolve: {
      dedupe: ['react', 'react-dom', 'vue'],
    },
  },
});
