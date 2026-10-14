# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev      # Vite dev server em http://localhost:3000 (host 0.0.0.0) — sem pré-renderização
npm run build    # Build de produção: site estático pré-renderizado (SSG) em dist/
npm run lint     # Type-check apenas (tsc --noEmit) — não há ESLint
npm run preview  # Serve o build de dist/
npm run clean    # Remove dist/
npm run images   # Regenera as imagens de public/ a partir de design-source/masters/
npm run fonts    # Regenera as fontes de public/fonts/ e src/fonts.css
```

Não há testes configurados. O idioma do site e de todo o conteúdo é **português brasileiro (pt-BR)**.

> **`npm run build` na pasta de produção é o deploy.** Em `/root/apexvilla/sites/fenix` o nginx serve `dist/` diretamente: terminou o build, está no ar. Para testar sem publicar, mande a saída para outro lugar: `FENIX_OUT_DIR=/tmp/fenix-teste npm run build`.

## Arquitetura

Site institucional da **Fênix Funerária** (planos funerários em Goiás — unidades em Aparecida de Goiânia, Catalão e Ipameri). React 19 + Vite 6 + Tailwind CSS 4 (plugin `@tailwindcss/vite`) + ícones lucide-react. Domínio de produção: `https://fenixfuneraria.com`.

O site é **estático pré-renderizado (SSG)**: o build gera um HTML completo por rota, com o `<head>` próprio de cada página. No navegador o React hidrata esse HTML e a navegação entre páginas passa a acontecer sem recarregar. Não há servidor Node em produção.

### Mapa do código

| Onde | O quê |
|---|---|
| `src/pages/**/*.page.tsx` | As páginas. **O caminho do arquivo é a URL** (ver abaixo). |
| `src/sections/` | Seções da home (`Hero`, `Plans`, `Units`, `FaqSection`…), uma por arquivo. |
| `src/layout/` | `Navbar`, `Footer` e `PageShell` (moldura das páginas internas). |
| `src/data/site.ts` | **Fonte única dos dados de negócio**: telefones, unidades, planos, redes sociais. |
| `src/data/faqCentral.ts` | Perguntas frequentes (central + as `home: true` da home). |
| `content/blog/*.md` | Posts do blog (Markdown com frontmatter). |
| `src/routes.tsx` | Registro de rotas por arquivo (`import.meta.glob`) e `ALIASES`. |
| `src/router.ts` | `navigate()`, `useRoute()` e a regra de interceptação de links. |
| `src/App.tsx` | Raiz: troca de página, voltar/avançar, rolagem, meta tags. |
| `src/seo.ts` / `src/jsonld.ts` | Tags do `<head>` e dados estruturados, gerados dos metadados da rota. |
| `src/ui.tsx` | Peças pequenas: `FadeIn`, `SectionTitle`, `useCounter`, `Crossfade`, logo. |
| `src/main.tsx` / `src/entry-server.tsx` | Entrada do navegador (hidratação) e do build (HTML). |
| `scripts/build.mjs` | O build: cliente → SSR → HTML por rota → 404, aliases, sitemap. |

### Rotas: um arquivo por página

Não existe lista central de rotas. Criar `src/pages/<caminho>.page.tsx` registra a página no roteador, no prerender, no sitemap e nas meta tags, e ela vira um pedaço de JavaScript separado.

```
src/pages/index.page.tsx               →  /
src/pages/inscricao.page.tsx           →  /inscricao
src/pages/planos/plano-fenix.page.tsx  →  /planos/plano-fenix
src/pages/blog/index.page.tsx          →  /blog
src/pages/blog/[slug].page.tsx         →  /blog/:slug   (rota dinâmica)
src/pages/404.page.tsx                 →  página de "não encontrado" (vira dist/404.html)
```

**Como adicionar uma página:**

```tsx
// src/pages/servicos/tanatopraxia.page.tsx  →  /servicos/tanatopraxia
import type { RouteMeta } from '../../seo';
import PageShell, { Prose } from '../../layout/PageShell';

export const route: RouteMeta = {
  title: 'Tanatopraxia em Aparecida de Goiânia | Fênix Funerária', // ≤ 60 caracteres
  description: 'Resumo da página em até 155 caracteres.',
  breadcrumb: 'Tanatopraxia',                            // rótulo desta página na trilha
  parents: [{ name: 'Serviços', path: '/servicos' }],    // níveis intermediários (opcional)
};

export const jsonLd = [/* blocos schema.org desta página — opcional */];

export default function Tanatopraxia() {
  return (
    <PageShell eyebrow="Serviços" title="Tanatopraxia" lead="Uma frase de abertura.">
      <Prose>
        <h2>…</h2>
        <p>…</p>
      </Prose>
    </PageShell>
  );
}
```

- `RouteMeta` (em `src/seo.ts`) aceita ainda `noindex`, `sitemap` (`false` ou `{ priority, changefreq }`), `lastmod`, `ogImage`, `ogType`, `ogDescription`, `keywords` e `preloadImage` (imagem de LCP da página).
- A trilha de navegação visível e o `BreadcrumbList` do JSON-LD saem de `breadcrumb` + `parents` — não escreva a trilha à mão.
- `title`, `description`, canonical, robots, Open Graph e Twitter são gerados a partir de `route`.
- Links internos são `<a href="/caminho">` comuns (o App intercepta o clique). Para navegar por código: `navigate('/caminho')` de `src/router.ts`. Âncoras da home a partir de outras páginas: `/#plans`.
- Não use `motion` nem estado inicial `opacity: 0` em conteúdo: o HTML do build precisa sair visível. Para animar a entrada ao rolar, use `<FadeIn>`.

**Rota dinâmica** (um arquivo, várias URLs): `route` e `jsonLd` viram funções de `params`, e o arquivo exporta `staticPaths()`.

```tsx
// src/pages/blog/[slug].page.tsx
export const staticPaths = () => POSTS.map((p) => `/blog/${p.slug}`);
export const route = ({ slug }: RouteParams): RouteMeta | null => {
  const post = POSTS.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.description, breadcrumb: post.title,
                  parents: [{ name: 'Blog', path: '/blog' }], ogType: 'article', lastmod: post.updated } : null; // null → 404
};
export const jsonLd = ({ slug }: RouteParams) => [/* Article… */];
export default function Post({ params }: PageProps) { /* params.slug */ }
```

`RouteParams` e `PageProps` vêm de `src/routes.tsx`. Para ler os Markdown no build e no navegador: `import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default', eager: true })`.

**Endereços alternativos** (`/privacy` → `/privacidad`, `/deletion` → `/exclusao`…) ficam em `ALIASES`, em `src/routes.tsx`. O build grava uma cópia do HTML canônico em cada um.

### Layout das páginas internas (`src/layout/PageShell.tsx`)

- `<PageShell title eyebrow? lead? width? cta?>` — barra do topo, faixa de título com o **H1** (um por página), trilha de navegação, conteúdo, bloco de contato, rodapé e botão flutuante do WhatsApp. `width="prose"` para texto corrido, `"wide"` (padrão) para grades/tabelas. `cta={false}` esconde o bloco de contato; `cta={{ title, text, whatsappMessage, showPlans }}` ajusta os textos.
- `<Prose>` — tipografia de texto longo (classe `.prose-fenix` em `index.css`): `h2`, `h3`, `p`, listas, links, `blockquote`, tabelas.
- `<CtaBlock>` — "Ligar 24h · WhatsApp · Conheça os planos", para usar no meio de uma página.
- `<Breadcrumbs tone="light" />` — a trilha, fora da faixa de título.
- `<Navbar home />` / `<Footer home />` — a prop `home` só é usada na home (âncoras locais + scroll spy).

### Estrutura da home (`src/pages/index.page.tsx`)

`IntroOverlay` → `Navbar` → `Hero` → `Differentials` → `Plans` (Fênix R$53 / Ametista R$85 — o Ônix saiu do site em 14/10/2026; `/planos/plano-onix` é alias do Ametista) → `HowItWorks` → `About` (contadores) → `Units` → `Testimonials` → `Coverage` (carrossel 3D) → `FaqSection` → `Contact` → `Footer` (o selo PERFILAB saiu em 14/10/2026) → `FloatingContact`.

Contato/proposta não envia para backend: o formulário monta uma mensagem formatada e abre o WhatsApp via `WhatsAppModal.tsx` (os números por unidade vêm de `src/data/site.ts`).

### Movimento sem JavaScript no caminho crítico

A home não carrega a biblioteca `motion`; ela só entra no pedaço da Inscrição Digital. O resto é CSS (`src/index.css`):

- **Revelação ao rolar**: `<FadeIn>` marca o elemento com `data-reveal`; um script inline no `<head>` (`index.html`) põe `class="js"` no `<html>` e revela cada bloco com `IntersectionObserver`, já sobre o HTML pré-renderizado. Sem JavaScript nada fica escondido.
- **Hero**: parallax e barra de progresso por animação ligada à rolagem (`animation-timeline: scroll()`), com degradação para estático. O título, o slogan e o parágrafo **não** têm fade — são o elemento de LCP.
- **Atmosfera do hero** (`.hero-rays`, `.hero-mist`, `.hero-embers`, `.hero-kenburns`, `.hero-pointer-light`): raios de luz, névoa, faíscas douradas e zoom lento no céu, só com `transform`/`opacity` (compositor). A luz que segue o mouse é o único JS (`usePointerLight` em `Hero.tsx`, só desktop). Não anime nada que repinte o `<h1>` (ex.: `background-position` no "difíceis"): ele é o LCP — custou ~300 ms de TBT no teste.
- **Abertura das nuvens**: o bloco está no HTML, escondido; o mesmo script inline liga a classe `intro-on` na primeira visita da sessão à home e a animação é toda CSS. Não atrasa a pintura nem esconde conteúdo do crawler.
- **Contadores**: saem no HTML com o valor final (20+, 170.000+, 3); a animação é um enfeite no cliente (`useCounter`).
- **Carrossel 3D de coberturas**: gira por `@keyframes services-3d-spin`. O JavaScript só assume o `transform` quando o usuário arrasta ou clica nas setas (classe `.services-3d-inner--manual`); o ângulo é retomado pela Web Animations API.
- **Sanfona do FAQ**: `.accordion-panel` (grade `0fr → 1fr`); todas as respostas ficam no HTML.
- Evite `filter: blur()` e `backdrop-filter` em elementos grandes da primeira dobra — custam caro na primeira pintura de aparelhos fracos. Brilhos difusos são gradientes radiais (`.hero-glow`).

### O build (`scripts/build.mjs`)

1. Build do cliente (JS com hash + cópia de `public/`).
2. O CSS é **embutido no HTML** (sem requisição bloqueante) e as tags de script do Vite são trocadas por um carregador mínimo: o JavaScript só começa a baixar **depois da primeira pintura com conteúdo** (ou no primeiro toque), com prioridade baixa. O HTML já é a página; o JS só a torna interativa.
3. Build SSR de `src/entry-server.tsx` (temporário, em `node_modules/.fenix-ssr`).
4. Para cada rota: HTML em `dist/<rota>/index.html`, com `data-ssr="<rota>"` no `#root`.
5. `dist/404.html`, cópias dos `ALIASES` e `dist/sitemap.xml` (gerado; `lastmod` = `route.lastmod` ou a data do último commit do arquivo da página).

O `index.html` da raiz é o molde: tem os marcadores `<!--seo:start-->…<!--seo:end-->` (trocados pelas tags da rota) e `<!--app-html-->` (trocado pelo HTML). Não os remova. No servidor de desenvolvimento não há pré-renderização: o cliente monta a página do zero e aplica as meta tags.

Cuidados ao escrever componentes (o código roda em Node no build):
- Nada de `window`/`document`/`localStorage` durante a renderização — só dentro de `useEffect` ou de handlers.
- Nada que mude entre o build e o navegador no primeiro render (`Math.random()`, data de hoje): causa erro de hidratação. Preencha no `useEffect`.
- `position: fixed` dentro de componente vai por portal (ver `WhatsAppModal`).

### SEO (`src/seo.ts`, `src/jsonld.ts`)

- As tags variáveis do `<head>` levam `data-seo`; o que é igual em todo o site (ícones, fonte pré-carregada, `og:site_name`) fica fixo no `index.html`.
- JSON-LD da home: `FuneralHome` (com as unidades como `department` e os planos em `hasOfferCatalog`), `WebSite` e `FAQPage` — tudo gerado de `src/data/site.ts` e das perguntas `home: true`. **Não há mais JSON-LD escrito à mão no `index.html`.**
- Ao mudar telefone, endereço ou plano: edite só `src/data/site.ts`.
- O preload da imagem de LCP sai de `imagePreloads()` (`src/SmartImage.tsx`), a mesma fonte do `<picture>`.

### Imagens (`scripts/build-images.py` + `src/SmartImage.tsx`)

As artes originais ficam em `design-source/masters/` e **nunca** são publicadas. O script gera em `public/` as versões responsivas em **AVIF + WebP + JPEG** e várias larguras (cards 400/600/750, `family` 500/750/1024, hero 640/1024 + recorte retrato 432/576), o logotipo, o conjunto completo de favicons/ícones PWA e a imagem de compartilhamento `og-image.jpg`. Também escreve `src/imagePlaceholders.ts` com dimensões, formatos e miniaturas base64 (blur-up). Dependência Python: `pillow-avif-plugin`.

Para trocar logo ou favicon: substitua o arquivo em `design-source/masters/` e rode `npm run images`. Nada mais precisa mudar no código.

O logotipo e os favicons têm nome de arquivo fixo e o nginx os serve com cache de 30 dias — trocar a arte sem mais nada deixaria o logotipo antigo na tela de quem já visitou o site, por semanas. Por isso o script calcula um hash dos arquivos de marca (`ASSET_VERSION`, exportado em `src/imagePlaceholders.ts`) e carimba `?v=<hash>` nos `<link rel="icon">` do `index.html` e nos ícones do `site.webmanifest`; as URLs do logotipo (`src/ui.tsx`) leem `ASSET_VERSION`. O carimbo cobre **apenas** os arquivos da raiz de `public/`: as fotos em `assets/` e `unidades/` ficam de fora de propósito.

Use sempre `<SmartImage name="chave" />` para fotos — ele entrega AVIF, depois WebP, com fallback JPEG, `srcset`, `width`/`height` (evita CLS), `loading="lazy"` e, onde o catálogo tem recorte retrato, direção de arte por `media`. Marque `priority` **apenas** na imagem de LCP da página e declare a mesma imagem em `route.preloadImage` — o `<link rel="preload">` é gerado por `imagePreloads()`, a mesma fonte do `<picture>`, para o navegador não baixar a imagem duas vezes.

### Fontes (`scripts/build-fonts.py` + `src/fonts.css`)

Lato e Playfair Display são servidas do próprio site (`public/fonts/*.woff2`, subsets latin e latin-ext, hash no nome) — não há mais nenhuma requisição a `fonts.googleapis.com`. `npm run fonts` gera os woff2 a partir de `design-source/fonts/`, escreve `src/fonts.css` (importado no topo de `src/index.css`) e mantém em dia o hash do `<link rel="preload" as="font">` do `index.html` (só a Playfair regular, a do título). `fonts.css` define também fontes de fallback com métricas ajustadas ("Lato Fallback", "Playfair Fallback"…), listadas nos tokens `--font-sans`/`--font-serif`: o texto não muda de tamanho quando a fonte de verdade chega. Dependências Python: `fonttools` e `brotli`.

### Conteúdo de FAQ

`src/data/faqCentral.ts` é a fonte única. As entradas com `home: true` aparecem na home: o módulo virtual `virtual:home-faq` (plugin em `vite.config.ts`) filtra essas entradas no build, para a home não carregar a central inteira. A seção visível e o JSON-LD `FAQPage` da home saem da mesma lista — não há mais cópia para manter em sincronia. O campo `confirmar` nunca é exibido.

### Design system

Definido em `src/index.css` via `@theme` do Tailwind 4 (não há `tailwind.config`): tokens `--color-primary` (azul #1B4F8A), `--color-gold` (#C9A96E), fontes Lato (`--font-sans`) e Playfair Display (`--font-serif`), sombras `shadow-premium`/`shadow-volumetric`. Classes utilitárias custom (btn-shimmer, section-pattern, intro-*, services-3d-*) também vivem nesse arquivo. Ao criar UI nova, usar esses tokens — não hardcodar cores fora da paleta.

### Deploy e servidor

- **Deploy real: `npm run build` na pasta de produção.** O container `fenix-web` (nginx) monta `/root/apexvilla/sites/fenix/dist` como raiz e fica atrás do Traefik, que termina o TLS; o Cloudflare está na frente (brotli, HTTP/2-3). Não há passo de publicação — terminou o build, está no ar. Em qualquer outra pasta (worktree, cópia), o build é inofensivo.
- A configuração do servidor é `/root/apexvilla/deploy/fenix/nginx/default.conf` (**fora deste repositório**). `docs/nginx/default.conf` guarda a versão que o site pré-renderizado precisa: `try_files $uri $uri/index.html =404`, `error_page 404 /404.html`, tipo do `.webmanifest`, cache imutável de `/fonts/` e redirect da barra final. **Sem ela, as rotas internas respondem com um 301 para a URL com barra e rota inexistente devolve a home com status 200.** Ao mexer em rota, cache ou redirect, é esse arquivo que muda o comportamento em produção.
- `vercel.json`, `public/.htaccess` e `public/_redirects` **não são lidos por esse nginx** — ficam para uma eventual migração para Vercel/Netlify/Apache (e ainda descrevem o site como SPA de um HTML só; revisar antes de usar).
- `public/` é copiado como raiz do site: imagens, fontes, `robots.txt`. O `sitemap.xml` **não** fica em `public/`: é gerado pelo build.
- `public/googlefb49393c2fe5f1d8.html` é a verificação de propriedade do Google Search Console. Ele mora em `public/` de propósito: em `dist/` seria apagado a cada build.
- `dist/` é ignorado pelo git — gerar com `npm run build` na hora do deploy.

### Observações

- O alias `@` aponta para a raiz do projeto.
- `fenix-inscricao.html` na raiz é uma versão HTML estática legada do formulário de inscrição — a versão viva é `src/InscricaoDigital.tsx`.
