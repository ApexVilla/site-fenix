import React, { useEffect, useRef, useState } from 'react';
import { RouteContext, registerNavigator, shouldIntercept } from './router';
import { normalizePath, resolveRoute, type ResolvedRoute } from './routes';
import { applyHead, buildHead } from './seo';
import { initAnalytics, track } from './analytics';
import BarraContato from './components/conversao/BarraContato';
import { WhatsAppHost } from './components/conversao/WhatsAppLink';
import CookieBanner from './components/CookieBanner';

/**
 * Raiz do site: guarda a página atual e troca de página sem recarregar.
 *
 * As páginas moram em src/pages/ (ver src/routes.tsx). Aqui só há roteamento:
 * interceptar cliques em links internos, reagir ao voltar/avançar do navegador,
 * atualizar as meta tags e cuidar da rolagem.
 *
 * Também mora aqui o que é igual em TODAS as páginas, inclusive nas que não
 * usam o PageShell (inscrição, páginas jurídicas): o link "pular para o
 * conteúdo", a barra fixa de contato do celular, o seletor de unidade do
 * WhatsApp e a medição (src/analytics.ts).
 */

/** O que fazer com a rolagem depois que a página nova for desenhada. */
type ScrollIntent = { hash: string } | 'top' | null;

/**
 * "Pular para o conteúdo": leva o foco — e não só a rolagem — para o conteúdo
 * principal. O alvo é `#conteudo`; nas páginas que ainda não têm esse id, vale
 * o primeiro <main>.
 */
function skipToContent(event: React.MouseEvent<HTMLAnchorElement>) {
  const main = document.getElementById('conteudo') ?? document.querySelector<HTMLElement>('main');
  if (!main) return;
  event.preventDefault();
  if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
  main.focus({ preventScroll: true });
  main.scrollIntoView({ behavior: 'auto', block: 'start' });
}

function scrollToHash(hash: string) {
  let target: Element | null = null;
  try {
    target = document.querySelector(hash);
  } catch {
    /* âncora que não é um seletor válido */
  }
  target?.scrollIntoView({ behavior: 'auto', block: 'start' });
}

export default function App({ initial }: { initial: ResolvedRoute }) {
  const [current, setCurrent] = useState(initial);
  const scrollIntent = useRef<ScrollIntent>(null);
  // Só a navegação mais recente pode trocar a página: num 4G lento, dois
  // cliques seguidos não podem terminar na página do primeiro.
  const latest = useRef(0);
  // Lido pelo leitor de tela a cada troca de página (vazio no primeiro carregamento).
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => initAnalytics(), []);

  useEffect(() => {
    const show = async (pathname: string, intent: ScrollIntent) => {
      const ticket = ++latest.current;
      const next = await resolveRoute(pathname);
      if (ticket !== latest.current) return;
      scrollIntent.current = intent;
      applyHead(buildHead(next.path, next.meta, next.jsonLd));
      setCurrent(next);
      setAnnouncement(next.meta.title);
      track('page_view', { pagina: next.path, titulo: next.meta.title });
    };

    // Caminho que está na tela — o popstate compara com ele.
    let shownPath = normalizePath(window.location.pathname);

    const go = (to: string) => {
      const url = new URL(to, window.location.href);
      window.history.pushState({}, '', url.pathname + url.search + url.hash);
      shownPath = normalizePath(url.pathname);
      void show(url.pathname, url.hash ? { hash: url.hash } : 'top');
    };

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor || !shouldIntercept(event, anchor)) return;
      event.preventDefault();
      go(anchor.href);
    };

    // Voltar/avançar: a rolagem fica por conta do navegador. O popstate também
    // dispara em mudança de âncora na mesma página — aí não há o que trocar.
    const onPopState = () => {
      const path = normalizePath(window.location.pathname);
      if (path === shownPath) return;
      shownPath = path;
      void show(path, null);
    };

    registerNavigator(go);
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    return () => {
      registerNavigator(null);
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  // Rolagem depois da troca de página: topo, ou a âncora pedida (/#plans).
  useEffect(() => {
    const intent = scrollIntent.current;
    scrollIntent.current = null;
    if (!intent) return;
    if (intent === 'top') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    requestAnimationFrame(() => scrollToHash(intent.hash));
  }, [current]);

  // Primeiro carregamento com âncora em ambiente sem HTML pré-renderizado (dev):
  // o alvo só existe depois da montagem, então repetimos o salto.
  useEffect(() => {
    if (window.location.hash) requestAnimationFrame(() => scrollToHash(window.location.hash));
  }, []);

  const { Component } = current;
  return (
    <RouteContext.Provider value={current}>
      <a href="#conteudo" className="skip-link" onClick={skipToContent}>Pular para o conteúdo</a>
      <Component key={current.path} params={current.params} />
      <BarraContato />
      <WhatsAppHost />
      <CookieBanner />
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    </RouteContext.Provider>
  );
}
