
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Garante que process.env esteja disponível para o SDK do Gemini no navegador
    'process.env': process.env
  },
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
  },
});
