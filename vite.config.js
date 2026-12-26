import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import data from './src/data/books.json' with { type: 'json' };

const inline = new RegExp(`covers/(${data.showcase.join('|')})\\.webp`);

// dist/index.html ikki marta bosib ochilganda ham ishlashi uchun oddiy (module bo‘lmagan) skript chiqaramiz
const plainScript = () => ({
  name: 'plain-script',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html
        .replace(/<script type="module" crossorigin/g, '<script defer')
        .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), plainScript()],
  build: {
    modulePreload: false,
    chunkSizeWarningLimit: 3000,
    // bosh sahifadagi muqovalar 3D tekstura bo‘ladi: skript ichida tursa, faylni to‘g‘ridan-to‘g‘ri ochganda ham yuklanadi
    assetsInlineLimit: (file) => inline.test(file),
    rollupOptions: { output: { format: 'iife' } },
  },
});
