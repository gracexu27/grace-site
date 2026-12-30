// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // When you buy a domain, put it here (helps with link previews and SEO).
  // site: 'https://gracexu.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
