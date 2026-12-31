import { env } from 'node:process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { defineConfig } from 'astro/config';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const showcaseDir = resolve(rootDir, 'apps/showcase');

export default defineConfig({
  site: env.VERCEL_URL ? `https://${env.VERCEL_URL}` : 'https://pardeep1916p.github.io',
  base: env.VERCEL ? '/' : '/FormaUI1/',
  integrations: [react(), vue()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  vite: {
    resolve: {
      alias: {
        '@registry': resolve(rootDir, 'registry'),
        '@formaui/core': resolve(rootDir, 'packages/core/src/index.ts'),
        '@formaui/tokens/css': resolve(rootDir, 'packages/tokens/tokens.css'),
        '@formaui/styles/css/reset': resolve(rootDir, 'packages/styles/css/reset.css'),
        '@formaui/styles/css': resolve(rootDir, 'packages/styles/css/formaui.css'),
        'radix-ui': resolve(showcaseDir, 'node_modules/radix-ui'),
        'lucide-react': resolve(showcaseDir, 'node_modules/lucide-react'),
      },
      dedupe: ['react', 'react-dom', 'vue'],
    },
    server: {
      fs: {
        allow: [rootDir],
      },
    },
  },
});
