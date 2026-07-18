# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev      # Vite dev server em http://localhost:3000 (host 0.0.0.0)
npm run build    # Build de produção para dist/
npm run lint     # Type-check apenas (tsc --noEmit) — não há ESLint
npm run preview  # Serve o build de dist/
npm run clean    # Remove dist/
```

Não há testes configurados. O idioma do site e de todo o conteúdo é **português brasileiro (pt-BR)**.

## Arquitetura

Site institucional da **Fênix Funerária** (planos funerários em Goiás — unidades em Aparecida de Goiânia, Catalão e Ipameri). SPA React 19 + Vite 6 + Tailwind CSS 4 (plugin `@tailwindcss/vite`) + Motion (`motion/react`) + ícones lucide-react. Domínio de produção: `https://fenixfuneraria.com`.

### Roteamento (sem react-router)

`src/App.tsx` implementa um roteador manual via `window.history.pushState` + listener de `popstate`. As views são componentes de página inteira trocados por estado:

- `/` → home (todas as seções em `App.tsx`)
- `/inscricao` → `InscricaoDigital.tsx` (formulário de adesão multi-etapas)
- `/privacidad` ou `/privacy` → `PrivacyPolicy.tsx`
- `/terms` → `TermsOfService.tsx`
- `/exclusao` (e aliases) → `DataDeletion.tsx`

Ao adicionar uma rota: atualizar o `useEffect` de `handleLocation`, o tipo do estado `view`, os rewrites de SPA (já cobertos por `vercel.json`, `public/_redirects` e `public/.htaccess` — catch-all para `index.html`) e o `public/sitemap.xml`.

### Estrutura da home

Tudo em `src/App.tsx` (~1500 linhas): `IntroOverlay` (abertura com nuvens/logo, ~2.8s) → `Navbar` → `Hero` (parallax) → `Differentials` → `Plans` (Fênix R$53 / Ônix R$68) → `HowItWorks` → `About` (contadores) → `Units` → `Testimonials` → `Coverage` (carrossel 3D CSS) → `Contact` → `Footer` → `FloatingContact`.

Contato/proposta não envia para backend: o formulário monta uma mensagem formatada e abre o WhatsApp via `WhatsAppModal.tsx`.

### Design system

Definido em `src/index.css` via `@theme` do Tailwind 4 (não há `tailwind.config`): tokens `--color-primary` (azul #1B4F8A), `--color-gold` (#C9A96E), fontes Lato (`--font-sans`) e Playfair Display (`--font-serif`), sombras `shadow-premium`/`shadow-volumetric`. Classes utilitárias custom (btn-shimmer, section-pattern, intro-*, services-3d-*) também vivem nesse arquivo. Ao criar UI nova, usar esses tokens — não hardcodar cores fora da paleta.

### Deploy e SEO

- Deploy primário: Vercel (`vercel.json`); `public/.htaccess` e `public/_redirects` cobrem Apache/Netlify.
- `public/` é copiado como raiz do site: imagens, `robots.txt`, `sitemap.xml`.
- SEO é todo estático em `index.html` (meta tags, Open Graph, JSON-LD `FuneralHome` com dados reais das unidades). Ao mudar telefone/endereços/planos, atualizar também o JSON-LD.
- `dist/` é ignorado pelo git — gerar com `npm run build` na hora do deploy.

### Observações

- `vite.config.ts` injeta `process.env.GEMINI_API_KEY` de `.env.local` (origem AI Studio); o alias `@` aponta para a raiz do projeto.
- `fenix-inscricao.html` na raiz é uma versão HTML estática legada do formulário de inscrição — a versão viva é `src/InscricaoDigital.tsx`.
