// Builds the prototype screens in screens/ for GitHub Pages.
// They are published under /respondio-onboarding/screens/, next to Storybook.
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = resolve(import.meta.dirname, 'screens');

export default defineConfig({
  root,
  base: './',
  plugins: [react()],
  build: {
    outDir: resolve(import.meta.dirname, 'dist/screens'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        improvedStep: resolve(root, 'improved-step/index.html'),
        secondScreen: resolve(root, 'second-screen/index.html'),
      },
    },
  },
});
