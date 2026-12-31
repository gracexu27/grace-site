// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Your domain (helps with link previews and search engines).
  site: 'https://gracexu.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
