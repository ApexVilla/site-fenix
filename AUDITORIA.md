# Auditoria e otimização — fenixfuneraria.com

Branch `otimizacao/ssg-seo-conteudo`, outubro de 2026. Este documento resume o que foi encontrado, o que mudou, as métricas antes e depois e o que falta para publicar.

## 1. Problemas encontrados (linha de base, produção em 02/10/2026)

Lighthouse 13.5, rodado da VPS contra https://fenixfuneraria.com:

| | Desempenho | FCP | LCP | TBT | Speed Index | Acessibilidade |
|---|---|---|---|---|---|---|
| Mobile | 59 | 3,5 s | 4,3 s | 740 ms | 3,9 s | 100 |
| Desktop | 97 | 0,8 s | 1,0 s | 0 ms | 1,2 s | 100 |

- HTML inicial vazio (SPA): conteúdo, preços e contadores só existiam depois do JavaScript; contadores saíam como "0+".
- O elemento de LCP era o **texto do hero**, que só aparecia após montar o React — não a foto.
- ~135 kB de JS gzip antes da primeira pintura (React + biblioteca de animação em toda página).
- Fontes vindas do Google Fonts; fotos só em WebP/JPEG, sem recorte para celular.
- Uma única página indexável com conteúdo próprio; FAQ com 9 perguntas.
- *Soft 404*: qualquer URL inexistente respondia 200 com a home. `www.fenixfuneraria.com` respondia 404. `/site.webmanifest` saía como `application/octet-stream`.
- WhatsApp só por `window.open` dentro de um modal — nenhum link `wa.me` rastreável.

## 2. O que foi feito

**Performance (Fase 1)**
- Pré-renderização por rota com o próprio Vite (`scripts/build.mjs`): cada página sai pronta em HTML e o React só hidrata. O CSS vai embutido e o JS entra depois da primeira pintura.
- `App.tsx` (1.894 linhas) quebrado em `src/sections/`, `src/layout/`, `src/pages/`; dados de negócio numa fonte única (`src/data/site.ts`).
- Home sem a biblioteca `motion` (animações em CSS + IntersectionObserver); contadores saem com o valor final.
- Fontes Lato e Playfair em woff2 locais, com subset e fallbacks de métrica ajustada.
- Fotos em AVIF + WebP + JPEG nas larguras dos slots reais; recorte retrato do hero para celular (61,6 kB → 23,9 kB).

**SEO (Fase 2)** — 36 URLs no sitemap (era 4):
- Planos: `/planos`, `/planos/plano-fenix`, `/planos/plano-onix`, `/planos/comparativo`.
- Unidades: `/funeraria-aparecida-de-goiania`, `/funeraria-catalao`, `/funeraria-ipameri`, `/plano-funerario-goiania`, `/contato`.
- Serviços: `/servicos`, translado, tanatopraxia, sala de velório; guia `/o-que-fazer-quando-alguem-falece` (HowTo).
- `/perguntas-frequentes`, `/blog` (10 posts, 5 categorias, paginação, RSS em `/blog/rss.xml`).
- JSON-LD por página (FuneralHome por unidade, Service/Offer por plano, FAQPage sem repetição entre páginas, Article, HowTo, BreadcrumbList). Sem `AggregateRating`: não há avaliações verificadas.
- Página 404 real; sitemap gerado no build.

**Central de FAQ (Fase 3)** — 50 perguntas em 9 categorias, busca com Fuse.js (acentos, erros de digitação, sinônimos, filtro, `?q=` compartilhável), "sem resultado" com ligar/WhatsApp já com a dúvida, evento dos termos sem resultado.

**Blog (Fase 4)** — posts em `content/blog/*.md`, convertidos no build; como publicar: `docs/blog.md`.

**Conversão (Fase 5)** — barra fixa "Ligar 24h / WhatsApp" no celular, botão "Falecimento agora? Ligue 24h" no cabeçalho, links `wa.me` reais com mensagem por contexto e unidade, formulário com máscara de telefone, LGPD e filtro anti-robô, camada de medição (`src/analytics.ts`, eventos em `dataLayer`).

**Acessibilidade (Fase 6)** — contraste do hero, foco visível, alvos de 48 px, menu acessível, "pular para o conteúdo", `prefers-reduced-motion`.

## 3. Métricas depois (build final servido localmente, com gzip)

| Página | Desempenho | FCP | LCP | TBT | CLS | Speed Index | Acessib. | SEO |
|---|---|---|---|---|---|---|---|---|
| Home mobile (3 execuções) | 94–95 | 1,7 s | 2,7 s | 30–50 ms | ≤ 0,009 | 2,9–3,9 s | 97 | 100 |
| Home desktop (2 execuções) | 100 | 0,4 s | 0,6 s | 0–40 ms | 0,011 | 1,0 s | 97 | 100 |
| `/planos/plano-onix` mobile | 98 | 1,7 s | 2,1 s | 20 ms | 0,021 | 1,7 s | 96 | 100 |
| `/perguntas-frequentes` mobile | 97 | 1,8 s | 2,3 s | 20 ms | 0,014 | 1,8 s | 96 | 100 |
| Post do blog mobile | 96 | 1,7 s | 2,6 s | 20 ms | 0,013 | 1,7 s | 96 | 100 |
| `/funeraria-catalao` mobile | 98 | 1,7 s | 2,1 s | 30 ms | 0,004 | 1,7 s | 96 | 100 |
| Guia de urgência mobile | 98 | 1,7 s | 2,1 s | 40 ms | 0,006 | 1,7 s | 96 | 100 |

Comparação com as metas do pedido:
- Desempenho mobile ≥ 95: **atingido** na home (94–95) e nas páginas internas (96–98).
- TBT desktop < 100 ms: **atingido**.
- LCP < 2,0 s, FCP < 1,5 s, Speed Index < 2,5 s no mobile: **ainda não** na medição local (2,1–2,7 s / 1,7 s / 1,7–3,9 s). O Lighthouse nesta VPS mostra a primeira pintura mais tarde do que o Chrome mede direto (~0,3 s). Confirmar com o PageSpeed real depois do deploy.
- Acessibilidade 100: **96–97**. A única reprovação é o contraste do selo PERFILAB (componente de terceiro, não alterado).
- Páginas indexáveis 25+: **36**.

Outras verificações do build final: lint limpo; 42 rotas (com aliases) abertas a 360 px no Chrome sem erro de console, de hidratação nem rolagem lateral; um `<h1>` por página; todos os JSON-LD válidos; nenhum `{{`/`CONFIRMAR`, chamada ao Google Fonts ou `<iframe>` no HTML; nenhuma pendência interna nos arquivos JS.

## 4. Para publicar

1. **nginx** — aplicar `docs/nginx/default.conf` em `/root/apexvilla/deploy/fenix/nginx/default.conf` (`nginx -t` + reload). Sem isso, rota inexistente segue como 200 e as URLs com barra final ficam inconsistentes. Inclui o tipo do webmanifest e cache imutável para `/fonts/`.
2. **Build** — `npm run build` no diretório servido pelo container (substitui o `dist/` atual).
3. **Traefik** — criar o router de `www.fenixfuneraria.com` com redirect 301 para o domínio sem www (hoje responde 404).
4. `vercel.json`, `public/.htaccess` e `public/_redirects` ainda descrevem a SPA antiga; só importam numa migração de hospedagem.

## 5. Pendências com o cliente (`content/confirmar/`)

Nenhuma aparece no site: onde faltava o dado, o texto foi escrito de forma verdadeira sem ele.

| Arquivo | Itens | Exemplos |
|---|---|---|
| `conversao.md` | 6 | **depoimentos não confirmados como reais** (recomendado esconder: `EXIBIR_DEPOIMENTOS = false`), IDs GA4/Meta Pixel, WhatsApp 24h |
| `unidades.md` | 18 | coordenadas, NAP × Google Business Profile, cidades vizinhas atendidas, telefone da fachada (3283-0101 × 3283-0202), WhatsApp da matriz com 8 dígitos |
| `planos.md` | 16 | o que é "Invol", contagem dos 280 km, reajuste, cancelamento, selo "Mais escolhido" |
| `servicos.md` | 34 | quando a tanatopraxia é obrigatória, sala de velório em Catalão/Ipameri, cremação |
| `faq.md` | 36 | formas de pagamento, idade-limite, dependente extra, cemitérios |
| `blog-1-5.md` / `blog-6-10.md` | 29 / 27 | prazos de cartório, fluxo SAMU/SVO por cidade, documentos de translado |

## 6. Checklist pós-deploy

- [ ] Rodar o PageSpeed Insights (mobile e desktop) e registrar aqui.
- [ ] Validar no Rich Results Test: home, uma unidade, um plano, o guia, a FAQ e um post.
- [ ] Search Console: enviar `https://fenixfuneraria.com/sitemap.xml` e pedir indexação das páginas novas.
- [ ] Google Business Profile de cada unidade: apontar o site para a página da unidade e conferir o NAP.
- [ ] Preencher `GA4_ID`/`META_PIXEL_ID` em `src/analytics.ts` quando existirem (e revisar a Política de Privacidade).
- [ ] Ao editar `src/data/faqCentral.ts`, rodar `npx tsx src/components/faq/gerar-public-faq.ts` (o build para se esquecer).
