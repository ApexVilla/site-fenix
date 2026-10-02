import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { resolveRoute } from './routes';
import { applyHead, buildHead } from './seo';
import './index.css';

/**
 * Entrada do navegador.
 *
 * O HTML de cada rota já chega pronto do build (scripts/build.mjs). Aqui o
 * React só "assume" esse HTML (hidratação) — por isso a página precisa estar
 * carregada antes: hidratar exige renderizar exatamente a mesma árvore.
 */
async function start() {
  const root = document.getElementById('root')!;
  const initial = await resolveRoute(window.location.pathname);
  const app = (
    <StrictMode>
      <App initial={initial} />
    </StrictMode>
  );

  // `data-ssr` é gravado pelo prerender com o caminho que gerou aquele HTML.
  if (root.dataset.ssr === initial.path) {
    hydrateRoot(root, app);
    return;
  }

  // Sem HTML correspondente: servidor de desenvolvimento, ou um servidor que
  // devolveu o HTML de outra rota como fallback. Renderiza do zero.
  root.textContent = '';
  applyHead(buildHead(initial.path, initial.meta, initial.jsonLd));
  createRoot(root).render(app);
}

void start();
