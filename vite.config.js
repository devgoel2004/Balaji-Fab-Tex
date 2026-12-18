import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      input: [
        resolve(process.cwd(), 'index.html'),
        ...[
          'bedsheets',
          'sofa-covers',
          'cushion-covers',
          'doormats',
          'table-covers-runners',
        ].map((slug) => resolve(process.cwd(), `products/${slug}/index.html`)),
      ],
    },
  },
});