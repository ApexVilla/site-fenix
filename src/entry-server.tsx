import { prerender } from 'react-dom/static';
import App from './App.tsx';
import { ALIASES, listStaticPaths, resolveRoute } from './routes';
import { buildHead, canonicalUrl, headToHtml } from './seo';

/**
 * Entrada do build (SSR). Só roda em Node, dentro de scripts/build.mjs: gera o
 * HTML e as tags do <head> de cada rota. Nunca vai para o navegador.
 */

export { ALIASES, listStaticPaths };

export interface RenderedPage {
  path: string;
  html: string;
  head: string;
  file: string;
  notFound: boolean;
  noindex: boolean;
  sitemap: { loc: string; lastmod?: string; priority?: number; changefreq?: string } | null;
}

export async function renderPage(pathname: string): Promise<RenderedPage> {
  const route = await resolveRoute(pathname);

  // `prerender` espera todo Suspense/lazy resolver antes de devolver o HTML —
  // seções carregadas sob demanda entram completas no arquivo estático.
  const { prelude } = await prerender(<App initial={route} />);
  const html = await new Response(prelude).text();

  const { meta } = route;
  const indexable = !route.notFound && !meta.noindex && meta.sitemap !== false;
  return {
    path: route.path,
    html,
    head: headToHtml(buildHead(route.path, meta, route.jsonLd)),
    file: route.file,
    notFound: route.notFound,
    noindex: Boolean(meta.noindex),
    sitemap: indexable
      ? {
          loc: canonicalUrl(route.path),
          lastmod: meta.lastmod,
          ...(typeof meta.sitemap === 'object' ? meta.sitemap : {}),
        }
      : null,
  };
}
