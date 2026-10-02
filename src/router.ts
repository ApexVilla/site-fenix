import { createContext, useContext } from 'react';
import type { ResolvedRoute } from './routes';

/**
 * Navegação dentro do site, sem biblioteca de rotas.
 *
 * Os links são `<a href="/caminho">` comuns — rastreáveis pelo buscador e
 * funcionais sem JavaScript. Com o site carregado, o App intercepta o clique e
 * troca a página sem recarregar (ver `shouldIntercept`). Para navegar por
 * código (ex.: depois de um envio de formulário), use `navigate()`.
 */

export const RouteContext = createContext<ResolvedRoute | null>(null);

/** Rota atual: caminho, parâmetros, metadados e trilha de navegação. */
export function useRoute(): ResolvedRoute {
  const route = useContext(RouteContext);
  if (!route) throw new Error('useRoute fora do <App>');
  return route;
}

type Navigator = (to: string) => void;
let navigator_: Navigator | null = null;

/** O App registra aqui a função que troca de página. */
export function registerNavigator(fn: Navigator | null) {
  navigator_ = fn;
}

/** Vai para outra página do site (ex.: `navigate('/inscricao')` ou `navigate('/#plans')`). */
export function navigate(to: string) {
  if (navigator_) navigator_(to);
  else window.location.assign(to);
}

/**
 * Decide se um clique em link deve virar navegação interna. Fica de fora tudo
 * o que o navegador resolve melhor sozinho: outra origem, nova aba, download,
 * arquivos (PDF, RSS, imagens) e âncoras dentro da própria página.
 */
export function shouldIntercept(event: MouseEvent, anchor: HTMLAnchorElement): boolean {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download') || anchor.dataset.native !== undefined) return false;

  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return false;
  if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return false;

  const samePage = url.pathname.replace(/\/+$/, '') === window.location.pathname.replace(/\/+$/, '');
  if (samePage && url.hash) return false;
  return true;
}
