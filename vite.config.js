import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)), // permite usar @ para importar desde src
    },
  },
  server: {
    hmr: {
      overlay: false, // evita que los errores bloqueen la vista durante el desarrollo
    },
  },
  build: {
    outDir: 'dist', // carpeta de salida para producción
    sourcemap: false, // sin mapas de fuente en producción
  },
});