import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {defineConfig, transformWithEsbuild, type Plugin} from 'vite';
import {blogContent} from './src/blog/build/vite-plugin';

/**
 * Módulo virtual `virtual:home-faq`: as perguntas `home: true` da central de
 * FAQ, já filtradas.
 *
 * A central (src/data/faqCentral.ts) tem ~50 perguntas e ~50 kB. A home mostra
 * oito. Importar o arquivo inteiro na home faria todo visitante baixar as 50
 * para ler 8 — então o filtro acontece aqui, no build, e só as oito entram no
 * JavaScript da home. A fonte continua única: edite faqCentral.ts.
 */
function homeFaq(): Plugin {
  const id = 'virtual:home-faq';
  const source = path.resolve(__dirname, 'src/data/faqCentral.ts');
  return {
    name: 'fenix-home-faq',
    resolveId: (request) => (request === id ? '\0' + id : null),
    async load(resolved) {
      if (resolved !== '\0' + id) return null;
      this.addWatchFile(source);
      // faqCentral.ts é só dados (sem imports): dá para transpilar e avaliar sozinho.
      const {code} = await transformWithEsbuild(fs.readFileSync(source, 'utf8'), source, {format: 'esm'});
      const mod = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
      const items = mod.FAQ_ENTRIES.filter((e: {home?: boolean}) => e.home).map(
        (e: {id: string; question: string; answer: string}) => ({id: e.id, question: e.question, answer: e.answer}),
      );
      return `export const HOME_FAQ = ${JSON.stringify(items)};`;
    },
  };
}

export default defineConfig(() => {
  return {
    // blogContent: posts de content/blog/*.md convertidos em HTML no build
    // (módulos virtuais virtual:blog-index e virtual:blog-post/<slug>).
    plugins: [react(), tailwindcss(), homeFaq(), blogContent(__dirname)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      // Navegadores de 2020 em diante: dispensa a transpilação para sintaxe
      // antiga, que só engordava o pacote.
      target: 'es2020',
      // O manifesto diz qual arquivo final corresponde a cada página; o
      // prerender (scripts/build.mjs) usa para pré-carregar o pedaço certo.
      manifest: true,
      // As bibliotecas mudam muito menos que o código do site. Separando-as, um
      // deploy novo invalida só o pedaço da aplicação — o visitante recorrente
      // reaproveita React e os ícones do cache.
      rollupOptions: {
        output: {
          // Agrupar por caminho, e não por nome de pacote: 'react-dom/client'
          // é um módulo diferente de 'react-dom' e escaparia de uma lista fixa,
          // acabando junto do código da aplicação.
          manualChunks(id: string) {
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
      // Do not modify — file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
