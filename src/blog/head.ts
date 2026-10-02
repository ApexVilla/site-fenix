import { useEffect } from 'react';
import { useRoute } from '../router';

/**
 * Aplica no navegador as tags extras do <head> que a página declarou em
 * `export const head` (RSS, rel="prev"/"next").
 *
 * No HTML do build elas já vêm prontas. Este gancho cobre a navegação sem
 * recarregar: o App troca as tags geradas de `route`, e as extras entram aqui.
 * Levam `data-seo`, então saem sozinhas na próxima troca de página.
 */
export function useExtraHead() {
  const { head } = useRoute();

  useEffect(() => {
    for (const { tag, attrs = {} } of head ?? []) {
      const entries = Object.entries(attrs);
      const exists = Array.from(document.head.querySelectorAll(tag)).some((el) => entries.every(([k, v]) => el.getAttribute(k) === v));
      if (exists) continue;
      const el = document.createElement(tag);
      for (const [k, v] of entries) el.setAttribute(k, v);
      el.setAttribute('data-seo', '');
      document.head.appendChild(el);
    }
  }, [head]);
}
