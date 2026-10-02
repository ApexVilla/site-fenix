# Blog — Guia de Apoio às Famílias

Os posts são arquivos Markdown em `content/blog/`. Publicar um post novo é **criar o arquivo e rodar o build**: nenhum código precisa mudar.

## Publicar um post novo

1. Copie `content/blog/_template.md` para `content/blog/<slug>.md`.
   O nome do arquivo é o endereço do post (`/blog/<slug>`): minúsculo, sem acento, palavras separadas por hífen.
2. Preencha o front matter (o bloco entre as linhas `---`) seguindo os comentários do modelo e apague os comentários.
3. Escreva o corpo em Markdown simples (títulos `##`/`###`, parágrafos, listas, negrito, links, citação).
4. Confira gerando o site numa pasta de teste:

   ```bash
   FENIX_OUT_DIR=/tmp/fenix-teste npm run build
   ```

   Se algo estiver errado, o build para e diz o arquivo e o que corrigir. Ao terminar, abra `/tmp/fenix-teste/blog/<slug>/index.html` ou sirva a pasta com `npx vite preview --outDir /tmp/fenix-teste`.
5. Publique rodando `npm run build` na pasta de produção (`/root/apexvilla/sites/fenix`) — o nginx serve `dist/` diretamente.
6. Faça o commit e o push do arquivo `.md`.

O build refaz sozinho: a página do post, a listagem `/blog` (e `/blog/pagina/<n>`), a página da categoria, os "Continue lendo" dos outros posts, o feed `/blog/rss.xml` e o `sitemap.xml`.

### Campos do front matter

| Campo | Obrigatório | Regra |
|---|---|---|
| `title` | sim | até 60 caracteres; vira o H1 e o `<title>` |
| `description` | sim | até 155 caracteres; meta description, resumo do card e do RSS |
| `slug` | sim | igual ao nome do arquivo, sem `.md` |
| `date` | sim | `AAAA-MM-DD`, data de publicação |
| `updated` | sim | `AAAA-MM-DD`, última revisão (≥ `date`); vira o `lastmod` do sitemap e o `dateModified` |
| `category` | sim | exatamente uma de: Burocracia e documentos · Planejamento e planos · Luto e acolhimento · Tradições e religiões · Serviços funerários |
| `cover` | sim | chave de imagem do catálogo (`src/imagePlaceholders.ts`), ex.: `assets/diff_support` |
| `coverAlt` | sim | descrição da foto |
| `author` | sim | "Equipe Fênix Funerária" |
| `readingTime` | sim | minutos, número inteiro sem aspas |
| `faq` | não | lista de `q`/`a`; vira o bloco "Perguntas sobre este assunto" e o `FAQPage` |

O build recusa: campo faltando ou desconhecido, limite de caracteres estourado, data inválida, categoria fora da lista, capa inexistente, `# título` de nível 1 no corpo, HTML ou imagem no corpo, link interno sem `/` inicial, link para `/blog/<post>` que não existe e qualquer `{{ … }}` que sobre no texto publicado.

### Anotações `{{CONFIRMAR}}`

Pendências de conteúdo ficam em comentário HTML, numa linha própria, logo depois do parágrafo:

```markdown
<!-- {{CONFIRMAR: pergunta exata a validar}} -->
```

Todo comentário HTML é removido antes da conversão: não aparece no HTML nem no JavaScript publicado. Anote a mesma pergunta em `content/confirmar/`. Arquivos que começam com `_` (como o modelo) são ignorados.

### Foto nova para capa

Coloque a arte em `design-source/masters/`, rode `npm run images` e use a chave gerada em `cover`.

### Categoria nova

Acrescente em `src/blog/categories.ts` (nome, slug, descrição). Categoria sem post não ganha página nem botão no filtro.

## Como funciona (para quem mexe no código)

| Onde | O quê |
|---|---|
| `src/blog/build/vite-plugin.ts` | Lê `content/blog/*.md`, valida, converte com `marked`/`yaml` **no build** (só Node; nunca vai para o navegador). Expõe `virtual:blog-index` (metadados + carregadores) e `virtual:blog-post/<slug>` (HTML, índice e FAQ de um post — um pedaço de JS por post). |
| `src/blog/posts.ts` | Acesso aos posts, paginação (9 por página), categorias, relacionados, tags de RSS/prev/next. |
| `src/blog/jsonld.ts` | `Article`, `Blog`, `ItemList`. |
| `src/blog/rss.ts` | Feed RSS 2.0, gravado pelo `scripts/build.mjs` em `blog/rss.xml`. |
| `src/pages/blog/index.page.tsx` | `/blog` |
| `src/pages/blog/pagina/[pagina].page.tsx` | `/blog/pagina/<n>` (a partir de 2) |
| `src/pages/blog/categoria/[categoria].page.tsx` | `/blog/categoria/<slug>` |
| `src/pages/blog/[slug].page.tsx` | `/blog/<slug>` |
| `src/components/blog/` | Card, listagem e blocos do post. |

A página do post usa os ganchos opcionais de rota (`src/routes.tsx`): `load` carrega o HTML do post antes de renderizar (no build e no navegador, então a hidratação bate), `dataModules` diz ao build qual pedaço pré-carregar junto com a página e `head` acrescenta o `<link rel="alternate">` do RSS e os `rel="prev/next"` da paginação. No fim, o build lista no terminal os links internos que apontam para páginas inexistentes (aviso, não erro).
