import { env } from 'node:process';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: env.VERCEL_URL ? `https://${env.VERCEL_URL}` : 'https://pardeep1916p.github.io',
  base: env.VERCEL ? '/' : '/FormaUI1/',
  integrations: [react(), vue()],
});
