import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      // As bibliotecas mudam muito menos que o código do site. Separando-as, um
      // deploy novo invalida só o pedaço da aplicação — o visitante recorrente
      // reaproveita React, Motion e os ícones do cache.
      rollupOptions: {
        output: {
          // Agrupar por caminho, e não por nome de pacote: 'react-dom/client'
          // é um módulo diferente de 'react-dom' e escaparia de uma lista fixa,
          // acabando junto do código da aplicação.
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('motion-dom') || id.includes('motion-utils') || id.includes('/motion/') || id.includes('framer')) return 'motion';
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react';
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
