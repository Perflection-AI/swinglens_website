import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the dark Personality Test and Leaderboard pages into the
// Perflection Next preview (public/next/golfti, public/next/leaderboard).
// Run: npx vite build --config vite.next.config.ts
export default defineConfig({
  root: path.resolve(__dirname, 'next-pages'),
  base: './',
  publicDir: false,
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  build: {
    outDir: path.resolve(__dirname, 'public/next'),
    emptyOutDir: false,
    assetsDir: 'app-assets',
    rollupOptions: {
      input: {
        golfti: path.resolve(__dirname, 'next-pages/golfti/index.html'),
        leaderboard: path.resolve(__dirname, 'next-pages/leaderboard/index.html'),
      },
    },
  },
});
