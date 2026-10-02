import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_BY_ID, ENTRIES, ENTRY_BY_ID } from './data';
import { FaqList } from './FaqList';
import { FaqNoResults, FaqResults } from './FaqResults';
import type { SearchEngine } from './search';
import { FUZZY_THRESHOLD, editDistance, maxErrors, normalize } from './text';

/**
 * Central de perguntas frequentes: busca, filtro por categoria e a lista.
 *
 * O HTML do build traz as 50 perguntas e não conhece `?q=` nem a âncora: o
 * primeiro desenho no navegador é idêntico ao do build (sem erro de
 * hidratação) e só depois, num efeito, a busca da URL é aplicada.
 *
 * Desempenho: o campo não é controlado pelo React — digitar não redesenha
 * nada. O estado só muda depois de 150 ms sem tecla; a lista completa
 * (FaqList, com `memo`) não é redesenhada pela busca, só escondida.
 */

const SEARCH_DEBOUNCE = 150;
const TRACK_DEBOUNCE = 1000;
const INPUT_ID = 'faq-busca';

type Anchor = { id: string } | null;

function track(nome: 'faq_busca' | 'faq_busca_sem_resultado', detail: Record<string, string | number>) {
  window.dispatchEvent(new CustomEvent('fenix:evento', { detail: { nome, ...detail } }));
}

const plural = (n: number, one: string, many: string) => (n === 1 ? `1 ${one}` : `${n} ${many}`);

export default function FaqCentral() {
  const [query, setQuery] = useState('');
  const [hasText, setHasText] = useState(false);
  const [category, setCategory] = useState<string | null>(null);
  const [engine, setEngine] = useState<SearchEngine | null>(null);
  const [engineFailed, setEngineFailed] = useState(false);
  const [anchor, setAnchor] = useState<Anchor>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const debounce = useRef<number | undefined>(undefined);
  const loading = useRef<Promise<void> | null>(null);
  const ready = useRef(false);
  const lastTracked = useRef('');

  /* ---------- Fuse.js sob demanda ---------- */

  const loadEngine = useCallback(() => {
    if (loading.current) return;
    setEngineFailed(false);
    loading.current = import('./search').then(
      (mod) => {
        const created = mod.createEngine(ENTRIES, { normalize, editDistance, maxErrors, threshold: FUZZY_THRESHOLD });
        setEngine(() => created);
      },
      () => {
        // 4G caiu no meio do caminho: a página segue útil e a próxima tecla tenta de novo.
        loading.current = null;
        setEngineFailed(true);
      },
    );
  }, []);

  /* ---------- campo de busca ---------- */

  const applyQuery = useCallback(
    (value: string) => {
      window.clearTimeout(debounce.current);
      const next = value.trim().replace(/\s+/g, ' ');
      if (next) loadEngine();
      setQuery(next);
    },
    [loadEngine],
  );

  const onInput = (event: React.FormEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value;
    setHasText(value !== '');
    loadEngine();
    window.clearTimeout(debounce.current);
    debounce.current = window.setTimeout(() => applyQuery(value), SEARCH_DEBOUNCE);
  };

  const clearSearch = useCallback(() => {
    if (inputRef.current) inputRef.current.value = '';
    setHasText(false);
    applyQuery('');
  }, [applyQuery]);

  useEffect(() => () => window.clearTimeout(debounce.current), []);

  /* ---------- URL → estado (depois da hidratação) ---------- */

  // Este efeito vem ANTES do que lê a URL: na montagem ele ainda não está
  // "pronto" e não apaga o ?q= que acabou de chegar.
  useEffect(() => {
    if (!ready.current) return;
    const params = new URLSearchParams(window.location.search);
    if (query) params.set('q', query);
    else params.delete('q');
    if (category) params.set('categoria', category);
    else params.delete('categoria');
    const search = params.toString();
    // A âncora só faz sentido com a lista completa na tela.
    const hash = query || category ? '' : window.location.hash;
    const url = window.location.pathname + (search ? `?${search}` : '') + hash;
    if (url !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState(window.history.state, '', url);
    }
  }, [query, category]);

  useEffect(() => {
    const openHash = () => {
      let id = window.location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* âncora malformada: não corresponde a nenhuma pergunta */
      }
      if (!ENTRY_BY_ID.has(id)) return false;
      // A pergunta pedida mora na lista completa: sai a busca e o filtro.
      if (inputRef.current) inputRef.current.value = '';
      setHasText(false);
      window.clearTimeout(debounce.current);
      setQuery('');
      setCategory(null);
      setAnchor({ id });
      return true;
    };

    if (!openHash()) {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('categoria');
      if (cat && CATEGORY_BY_ID.has(cat)) setCategory(cat);
      // `?q=` da URL — ou o que a pessoa já digitou enquanto o JavaScript carregava.
      const typed = inputRef.current?.value ?? '';
      const initial = typed.trim() ? typed : (params.get('q') ?? '').slice(0, 120);
      if (initial.trim()) {
        if (inputRef.current) inputRef.current.value = initial;
        setHasText(true);
        applyQuery(initial);
      }
    }
    ready.current = true;

    window.addEventListener('hashchange', openHash);
    return () => window.removeEventListener('hashchange', openHash);
  }, [applyQuery]);

  // Abre a pergunta da âncora e rola até ela — depois que a lista voltou à tela.
  useEffect(() => {
    if (!anchor) return;
    const el = document.getElementById(anchor.id);
    if (!(el instanceof HTMLDetailsElement)) return;
    el.open = true;
    el.scrollIntoView({ block: 'start' });
    el.querySelector('summary')?.focus({ preventScroll: true });
  }, [anchor]);

  /* ---------- resultado ---------- */

  const outcome = useMemo(() => (query && engine ? engine(query) : null), [query, engine]);
  const visibleIds = useMemo(
    () => (outcome && category ? outcome.ids.filter((id) => ENTRY_BY_ID.get(id)?.category === category) : (outcome?.ids ?? null)),
    [outcome, category],
  );

  const searching = visibleIds !== null;
  const total = outcome?.ids.length ?? 0;
  const count = visibleIds?.length ?? 0;
  const categoryLabel = category ? CATEGORY_BY_ID.get(category)?.label : undefined;

  // Registro das buscas (o módulo de medição escuta `fenix:evento`). Espera a
  // pessoa parar de digitar, para não registrar cada tecla.
  useEffect(() => {
    if (!outcome || !query) return;
    const timer = window.setTimeout(() => {
      if (lastTracked.current === query) return;
      lastTracked.current = query;
      const termo = query.slice(0, 80);
      if (outcome.ids.length === 0) track('faq_busca_sem_resultado', { termo });
      else track('faq_busca', { termo, resultados: outcome.ids.length });
    }, TRACK_DEBOUNCE);
    return () => window.clearTimeout(timer);
  }, [outcome, query]);

  let status: string;
  if (query && !engine) {
    status = engineFailed
      ? 'Não foi possível carregar a busca agora. As perguntas continuam todas abaixo.'
      : 'Buscando…';
  } else if (searching) {
    status =
      count === 0
        ? `Nenhuma pergunta encontrada para “${query}”${categoryLabel ? ` em ${categoryLabel}` : ''}.`
        : `${plural(count, 'pergunta encontrada', 'perguntas encontradas')} para “${query}”${categoryLabel ? ` em ${categoryLabel}` : ''}.`;
  } else if (category) {
    const inCategory = ENTRIES.filter((e) => e.category === category).length;
    status = `${plural(inCategory, 'pergunta', 'perguntas')} em ${categoryLabel}.`;
  } else {
    status = `${ENTRIES.length} perguntas em ${CATEGORIES.length} categorias.`;
  }

  const chip = (pressed: boolean) =>
    `shrink-0 inline-flex items-center min-h-[48px] px-4 rounded-full border text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
      pressed ? 'bg-primary border-primary text-white' : 'bg-white border-gray-200 text-text-main hover:border-primary hover:text-primary'
    }`;

  return (
    <div>
      {/* Busca e filtros só funcionam com JavaScript; sem ele ficam fora do
          caminho (classe `js` no <html>, posta pelo script inline do index.html)
          e a lista completa segue logo abaixo. */}
      <div className="mb-10 [html:not(.js)_&]:hidden">
        <form role="search" aria-label="Buscar nas perguntas frequentes" onSubmit={(e) => { e.preventDefault(); applyQuery(inputRef.current?.value ?? ''); }}>
          <h2 className="font-serif text-2xl md:text-3xl text-text-main leading-tight mb-4">
            <label htmlFor={INPUT_ID}>Qual é a sua dúvida sobre o plano funerário?</label>
          </h2>
          <div className="relative">
            <Search size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-text-soft pointer-events-none" />
            <input
              ref={inputRef}
              id={INPUT_ID}
              name="q"
              type="search"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={120}
              placeholder="Digite sua dúvida… ex: carência, translado, dependentes"
              aria-describedby="faq-busca-status"
              onInput={onInput}
              onFocus={loadEngine}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && e.currentTarget.value) {
                  e.preventDefault();
                  clearSearch();
                }
              }}
              className="w-full min-h-[56px] pl-12 pr-14 rounded-2xl border border-gray-200 bg-white text-base text-text-main placeholder:text-text-soft shadow-premium [&::-webkit-search-cancel-button]:appearance-none"
            />
            {hasText && (
              <button
                type="button"
                onClick={() => {
                  clearSearch();
                  inputRef.current?.focus();
                }}
                aria-label="Limpar busca"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center text-text-soft hover:text-primary cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        <div
          role="group"
          aria-label="Filtrar por categoria"
          className="mt-4 -mx-5 px-5 flex gap-2 overflow-x-auto pb-2 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
        >
          <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)} className={chip(category === null)}>
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => setCategory(category === cat.id ? null : cat.id)}
              className={chip(category === cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <p id="faq-busca-status" role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-sm text-text-soft">
          {status}
        </p>
      </div>

      {searching &&
        (count > 0 ? (
          <FaqResults ids={visibleIds} highlight={outcome!.highlight} showCategory={category === null} />
        ) : (
          <FaqNoResults query={query} otherCategories={total} onSearchAll={() => setCategory(null)} onClear={clearSearch} />
        ))}

      <div hidden={searching}>
        <FaqList category={category} />
      </div>
    </div>
  );
}
