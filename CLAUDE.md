# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev      # Vite dev server em http://localhost:3000 (host 0.0.0.0)
npm run build    # Build de produção para dist/
npm run lint     # Type-check apenas (tsc --noEmit) — não há ESLint
npm run preview  # Serve o build de dist/
npm run clean    # Remove dist/
npm run images   # Regenera todas as imagens de public/ a partir de design-source/masters/
```

Não há testes configurados. O idioma do site e de todo o conteúdo é **português brasileiro (pt-BR)**.

## Arquitetura

Site institucional da **Fênix Funerária** (planos funerários em Goiás — unidades em Aparecida de Goiânia, Catalão e Ipameri). SPA React 19 + Vite 6 + Tailwind CSS 4 (plugin `@tailwindcss/vite`) + Motion (`motion/react`) + ícones lucide-react. Domínio de produção: `https://fenixfuneraria.com`.

### Roteamento (sem react-router)

`src/App.tsx` implementa um roteador manual via `window.history.pushState` + listener de `popstate`. As views são componentes de página inteira trocados por estado:

- `/` → home (todas as seções em `App.tsx`)
- `/inscricao` → `InscricaoDigital.tsx` (formulário de adesão em página única, dividido em seções)
- `/privacidad` ou `/privacy` → `PrivacyPolicy.tsx`
- `/terms` → `TermsOfService.tsx`
- `/exclusao` (e aliases) → `DataDeletion.tsx`

Ao adicionar uma rota: atualizar o `useEffect` de `handleLocation`, o tipo `ViewKey` **e o mapa `ROUTES` em `src/seo.ts`**, os rewrites de SPA (já cobertos por `vercel.json`, `public/_redirects` e `public/.htaccess` — catch-all para `index.html`) e o `public/sitemap.xml`.

Rotas que não sejam a home são carregadas por `React.lazy` + `Suspense` (code splitting) — quem chega pela home não baixa o formulário de inscrição nem as páginas jurídicas.

### SEO por rota (`src/seo.ts`)

Como a SPA troca de view sem recarregar, as meta tags estáticas do `index.html` descreveriam a home em todas as rotas. `useSeo(view)` reescreve título, description, canonical, robots, Open Graph e injeta o `BreadcrumbList` a cada mudança. **Fonte única dos dados de contato** (`PHONE`, `PHONE_E164`, `SITE_URL`) — importe daqui em vez de repetir strings.

### Estrutura da home

Tudo em `src/App.tsx`: `IntroOverlay` (abertura com nuvens/logo, ~1,6s, uma vez por sessão via `sessionStorage`) → `Navbar` (com scroll spy) → `Hero` (parallax) → `Differentials` → `Plans` (Fênix R$53 / Ônix R$68) → `HowItWorks` → `About` (contadores) → `Units` → `Testimonials` → `Coverage` (carrossel 3D) → `FaqSection` → `Contact` → `Footer` → `FloatingContact`.

O carrossel 3D de coberturas gira por **animação CSS** (`@keyframes services-3d-spin`), não por `requestAnimationFrame` — isso tira o trabalho do thread principal. O JavaScript só assume o `transform` quando o usuário arrasta ou clica nas setas, momento em que a classe `.services-3d-inner--manual` desliga a animação. O ângulo é retomado pela Web Animations API (`getAnimations()[0].currentTime`) para não haver salto.

Contato/proposta não envia para backend: o formulário monta uma mensagem formatada e abre o WhatsApp via `WhatsAppModal.tsx`.

### Imagens (`scripts/build-images.py` + `src/SmartImage.tsx`)

As artes originais ficam em `design-source/masters/` e **nunca** são publicadas. O script gera em `public/` as versões responsivas (WebP + JPEG, várias larguras), o logotipo, o conjunto completo de favicons/ícones PWA e a imagem de compartilhamento `og-image.jpg`. Também escreve `src/imagePlaceholders.ts` com dimensões e miniaturas base64 (blur-up).

Para trocar logo ou favicon: substitua o arquivo em `design-source/masters/` e rode `npm run images`. Nada mais precisa mudar no código.

O logotipo e os favicons têm nome de arquivo fixo e o nginx os serve com cache de 30 dias — trocar a arte sem mais nada deixaria o logotipo antigo na tela de quem já visitou o site, por semanas. Por isso o script calcula um hash dos arquivos de marca (`ASSET_VERSION`, exportado em `src/imagePlaceholders.ts`) e carimba `?v=<hash>` nos `<link rel="icon">` do `index.html`, nos ícones do `site.webmanifest` e nas URLs do logotipo em `App.tsx`. O carimbo cobre **apenas** os arquivos da raiz de `public/`: as fotos em `assets/` e `unidades/` ficam de fora de propósito — o `<link rel="preload">` do hero aponta para `/assets/hero-bg.webp` sem versão, e versionar só o preload faria o navegador baixar o LCP duas vezes.

Use sempre `<SmartImage name="chave" />` para fotos — ele entrega WebP com fallback, `srcset`, `width`/`height` (evita CLS) e `loading="lazy"`. Marque `priority` **apenas** no fundo do Hero, que é o elemento de LCP.

### Conteúdo de FAQ

`src/faq.ts` alimenta a seção visível. O mesmo conteúdo existe como JSON-LD `FAQPage` no `index.html` — fica lá, estático, para ser lido sem depender do JavaScript. **Ao editar uma resposta, atualize os dois lugares.**

### Design system

Definido em `src/index.css` via `@theme` do Tailwind 4 (não há `tailwind.config`): tokens `--color-primary` (azul #1B4F8A), `--color-gold` (#C9A96E), fontes Lato (`--font-sans`) e Playfair Display (`--font-serif`), sombras `shadow-premium`/`shadow-volumetric`. Classes utilitárias custom (btn-shimmer, section-pattern, intro-*, services-3d-*) também vivem nesse arquivo. Ao criar UI nova, usar esses tokens — não hardcodar cores fora da paleta.

### Deploy e SEO

- **Deploy real: `npm run build`.** O container `fenix-web` (nginx) monta `/root/apexvilla/sites/fenix/dist` como raiz e fica atrás do Traefik, que termina o TLS; o Cloudflare está na frente. Não há passo de publicação — terminou o build, está no ar. A configuração do servidor é `/root/apexvilla/deploy/fenix/nginx/default.conf` (fora deste repositório): cache, gzip e o fallback de SPA.
- `vercel.json`, `public/.htaccess` e `public/_redirects` **não são lidos por esse nginx** — ficam para uma eventual migração para Vercel/Netlify/Apache. Ao mexer em rota, cache ou redirect, o arquivo que muda o comportamento em produção é o `default.conf`.
- O nginx não conhece a extensão `.webmanifest` e o `default.conf` ainda não a declara: `/site.webmanifest` sai como `application/octet-stream`. Corrigir com um `location = /site.webmanifest { default_type application/manifest+json; }` — **não** com um bloco `types` dentro do `server`, que substituiria todo o `mime.types` herdado.
- `public/` é copiado como raiz do site: imagens, `robots.txt`, `sitemap.xml`.
- O `index.html` traz o SEO base e três blocos JSON-LD: `FuneralHome` (com as unidades como `department`), `WebSite` e `FAQPage`. Ao mudar telefone/endereços/planos, atualizar também o JSON-LD **e** `src/seo.ts`.
- `public/googlefb49393c2fe5f1d8.html` é a verificação de propriedade do Google Search Console. Ele mora em `public/` de propósito: em `dist/` seria apagado a cada build.
- `vercel.json` define cache (`immutable` para bundles com hash, uma semana para imagens, revalidação sempre para o HTML), cabeçalhos de segurança e os redirects 301 das URLs duplicadas.
- `dist/` é ignorado pelo git — gerar com `npm run build` na hora do deploy.

### Observações

- `vite.config.ts` injeta `process.env.GEMINI_API_KEY` de `.env.local` (origem AI Studio); o alias `@` aponta para a raiz do projeto.
- `fenix-inscricao.html` na raiz é uma versão HTML estática legada do formulário de inscrição — a versão viva é `src/InscricaoDigital.tsx`.
