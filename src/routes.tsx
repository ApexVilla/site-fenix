import type { ComponentType } from 'react';
import { crumbsFor, type Crumb, type HeadTag, type RouteMeta } from './seo';
import type { JsonLd } from './jsonld';

/**
 * Registro de rotas — por arquivo.
 *
 * Toda página é um arquivo `src/pages/**\/*.page.tsx`, e o caminho do arquivo É
 * a URL:
 *
 *   src/pages/index.page.tsx               →  /
 *   src/pages/inscricao.page.tsx           →  /inscricao
 *   src/pages/planos/plano-fenix.page.tsx  →  /planos/plano-fenix
 *   src/pages/blog/index.page.tsx          →  /blog
 *   src/pages/blog/[slug].page.tsx         →  /blog/:slug   (rota dinâmica)
 *   src/pages/404.page.tsx                 →  página de "não encontrado"
 *
 * Não existe lista central para editar: criar o arquivo já registra a rota no
 * roteador do navegador, no prerender (HTML estático), no sitemap e nas meta
 * tags. Cada página vira um pedaço de JavaScript separado (code splitting).
 *
 * O arquivo exporta:
 *
 *   export const route: RouteMeta = { title, description, breadcrumb, ... };
 *   export const jsonLd = [ ... ];            // opcional — dados estruturados
 *   export default function Pagina() { ... }  // o componente
 *
 * Em rota dinâmica, `route` e `jsonLd` são funções de `params`, e o arquivo
 * exporta também `staticPaths()` com a lista de URLs a pré-renderizar.
 * `route(params)` devolve `null` quando o item não existe → página 404.
 *
 * Opcionais, para páginas que dependem de conteúdo carregado à parte (blog):
 *
 *   export const load = (params) => import(...)   // dados da página
 *   export const head = (params) => [ ... ]       // tags extras do <head>
 *   export const dataModules = (params) => [ ... ] // módulos que `load` importa
 *
 * `load` termina ANTES de a página ser desenhada — no build e no navegador — e
 * o resultado chega ao componente por `useRoute().data` e ao `jsonLd` como
 * segundo argumento. Assim o HTML do build e a hidratação veem o mesmo
 * conteúdo, sem tela de carregamento.
 */

export type RouteParams = Record<string, string>;

export interface PageProps {
  params: RouteParams;
}

export interface PageModule {
  default: ComponentType<PageProps>;
  route: RouteMeta | ((params: RouteParams) => RouteMeta | null);
  jsonLd?: readonly JsonLd[] | ((params: RouteParams, data: unknown) => readonly JsonLd[]);
  /** Só em rotas dinâmicas: caminhos completos a pré-renderizar (ex.: "/blog/meu-post") */
  staticPaths?: () => string[] | Promise<string[]>;
  /** Dados que a página precisa ter em mãos antes de renderizar (ex.: o HTML de um post) */
  load?: (params: RouteParams) => Promise<unknown>;
  /** Tags extras do <head>, além das geradas de `route` (ex.: RSS, rel="prev"/"next") */
  head?: readonly HeadTag[] | ((params: RouteParams) => readonly HeadTag[]);
  /**
   * Ids dos módulos que `load` importa. O build os usa para pré-carregar o
   * pedaço de JavaScript certo junto com o da página, em vez de um após o outro.
   */
  dataModules?: (params: RouteParams) => string[];
}

/** Página já carregada e pronta para renderizar. */
export interface ResolvedRoute {
  /** Caminho canônico ("/404" quando não encontrada) */
  path: string;
  params: RouteParams;
  meta: RouteMeta;
  crumbs: Crumb[];
  jsonLd: readonly JsonLd[];
  Component: ComponentType<PageProps>;
  notFound: boolean;
  /** Arquivo de origem — o build usa para achar o chunk e a data do último commit */
  file: string;
  /** Resultado de `load()` da página, quando ela tem */
  data?: unknown;
  /** Tags extras do <head> declaradas pela página */
  head?: readonly HeadTag[];
  /** Ver `PageModule.dataModules` */
  dataModules?: string[];
}

/**
 * Endereços antigos ou alternativos que mostram uma página canônica. O
 * prerender grava uma cópia do HTML em cada um (com o canonical apontando para
 * a URL principal), então funcionam mesmo sem regra de redirect no servidor.
 */
export const ALIASES: Record<string, string> = {
  '/privacy': '/privacidad',
  '/deletion': '/exclusao',
  '/eliminacao': '/exclusao',
  '/exclusao-conta': '/exclusao',
  '/eliminacao-conta': '/exclusao',
  // O Plano Ônix saiu do site em 14/10/2026; o endereço antigo mostra o Plano Ametista.
  '/planos/plano-onix': '/planos/plano-ametista',
};

const modules = import.meta.glob<PageModule>('./pages/**/*.page.tsx');

const NOT_FOUND_FILE = './pages/404.page.tsx';

interface RouteEntry {
  file: string;
  /** Segmentos do caminho; os dinâmicos começam com ":" */
  segments: string[];
  dynamic: boolean;
  load: () => Promise<PageModule>;
}

function toSegments(file: string): string[] {
  return file
    .replace(/^\.\/pages\//, '')
    .replace(/\.page\.tsx$/, '')
    .split('/')
    .filter((s) => s !== 'index')
    .map((s) => s.replace(/^\[(.+)\]$/, ':$1'));
}

const entries: RouteEntry[] = Object.entries(modules)
  .filter(([file]) => file !== NOT_FOUND_FILE)
  .map(([file, load]) => {
    const segments = toSegments(file);
    return { file, segments, dynamic: segments.some((s) => s.startsWith(':')), load };
  })
  // Rotas fixas vencem as dinâmicas: /blog/rss não pode cair em /blog/:slug.
  .sort((a, b) => Number(a.dynamic) - Number(b.dynamic));

/** Tira barra final, /index.html e sobras de codificação. */
export function normalizePath(pathname: string): string {
  let path = pathname;
  try {
    path = decodeURI(pathname);
  } catch {
    /* URL malformada: segue com o texto original e cai no 404 */
  }
  path = path.replace(/\/index\.html$/, '/').replace(/\/+$/, '');
  return path === '' ? '/' : path;
}

function matchEntry(path: string): { entry: RouteEntry; params: RouteParams } | null {
  const parts = path.split('/').filter(Boolean);
  for (const entry of entries) {
    if (entry.segments.length !== parts.length) continue;
    const params: RouteParams = {};
    const ok = entry.segments.every((seg, i) => {
      if (seg.startsWith(':')) {
        params[seg.slice(1)] = parts[i];
        return true;
      }
      return seg === parts[i];
    });
    if (ok) return { entry, params };
  }
  return null;
}

async function resolveNotFound(): Promise<ResolvedRoute> {
  const mod = await modules[NOT_FOUND_FILE]();
  const meta = typeof mod.route === 'function' ? mod.route({})! : mod.route;
  return {
    path: '/404',
    params: {},
    meta: { ...meta, noindex: true, sitemap: false },
    crumbs: [],
    jsonLd: [],
    Component: mod.default,
    notFound: true,
    file: NOT_FOUND_FILE,
  };
}

/** Carrega a página de um endereço. Nunca rejeita por rota inexistente: devolve a 404. */
export async function resolveRoute(pathname: string): Promise<ResolvedRoute> {
  const requested = normalizePath(pathname);
  const path = ALIASES[requested] ?? requested;
  const match = matchEntry(path);
  if (!match) return resolveNotFound();

  const mod = await match.entry.load();
  const meta = typeof mod.route === 'function' ? mod.route(match.params) : mod.route;
  if (!meta) return resolveNotFound();

  const data = mod.load ? await mod.load(match.params) : undefined;
  const jsonLd = typeof mod.jsonLd === 'function' ? mod.jsonLd(match.params, data) : (mod.jsonLd ?? []);
  return {
    path,
    params: match.params,
    meta,
    crumbs: crumbsFor(path, meta),
    jsonLd,
    Component: mod.default,
    notFound: false,
    file: match.entry.file,
    data,
    head: typeof mod.head === 'function' ? mod.head(match.params) : mod.head,
    dataModules: mod.dataModules?.(match.params),
  };
}

/** Todos os caminhos a pré-renderizar (usado só no build). */
export async function listStaticPaths(): Promise<string[]> {
  const paths: string[] = [];
  for (const entry of entries) {
    if (!entry.dynamic) {
      paths.push('/' + entry.segments.join('/'));
      continue;
    }
    const mod = await entry.load();
    if (mod.staticPaths) paths.push(...(await mod.staticPaths()));
  }
  return paths;
}
