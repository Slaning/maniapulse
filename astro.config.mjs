import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  compressHTML: false,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
