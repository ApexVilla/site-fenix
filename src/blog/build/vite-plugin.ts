import fs from 'node:fs';
import path from 'node:path';
import { Marked, type Tokens } from 'marked';
import { parse as parseYaml } from 'yaml';
import type { Plugin } from 'vite';
import { IMAGES } from '../../imagePlaceholders';
import { CATEGORIES } from '../categories';
import type { PostContent, PostMeta, TocItem } from '../types';

/**
 * Conteúdo do blog: Markdown → HTML, no build.
 *
 * Este arquivo só roda em Node (é importado por vite.config.ts). O `marked` e o
 * `yaml` trabalham aqui e NUNCA entram no JavaScript do navegador: o site
 * recebe o resultado pronto, por dois módulos virtuais.
 *
 *   virtual:blog-index        → metadados de todos os posts (listagem, cards,
 *                               relacionados) + um carregador por post
 *   virtual:blog-post/<slug>  → { html, toc, faq } de UM post; cada um vira um
 *                               pedaço de JavaScript separado
 *
 * Os posts são os arquivos `content/blog/*.md` cujo nome não começa com "_".
 * Qualquer problema no front matter ou no corpo derruba o build com o nome do
 * arquivo e o que corrigir — um post quebrado não chega a ser publicado.
 */

const INDEX_ID = 'virtual:blog-index';
const POST_PREFIX = 'virtual:blog-post/';

const REQUIRED = ['title', 'description', 'slug', 'date', 'updated', 'category', 'cover', 'coverAlt', 'author', 'readingTime'] as const;
const ALLOWED = new Set<string>([...REQUIRED, 'faq']);
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/* Ids que a página do post já usa: um título do corpo não pode repetir. */
const RESERVED_IDS = ['root', 'conteudo', 'cta-titulo', 'post-indice', 'post-faq', 'post-autor', 'post-relacionados'];

interface Post {
  meta: PostMeta;
  content: PostContent;
}

class BlogError extends Error {
  constructor(file: string, problems: string[]) {
    super(`\n\nBlog: ${file} não pode ser publicado:\n${problems.map((p) => `  - ${p}`).join('\n')}\n`);
    this.name = 'BlogError';
  }
}

/** "2026-10-02" → "2 de outubro de 2026". Sem `Date`: não depende de fuso nem do dia do build. */
function dateLabel(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day === 1 ? '1º' : day} de ${MONTHS[month - 1]} de ${year}`;
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

/** "O que é carência?" → "o-que-e-carencia" */
function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const decodeEntities = (html: string) =>
  html
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const escapeAttr = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Converte o corpo de um post. `slugs` são os posts existentes, para validar os links /blog/<slug>. */
function renderBody(markdown: string, slugs: ReadonlySet<string>, problems: string[]): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set(RESERVED_IDS);

  const marked = new Marked({ gfm: true, async: false });
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 1) {
          problems.push('o corpo tem um título de nível 1 ("# ..."). O título do post vem do campo "title"; use "##" nas seções.');
        }
        if (depth !== 2 && depth !== 3) return `<h${depth}>${inner}</h${depth}>\n`;

        const text = decodeEntities(this.parser.parseInline(tokens, this.parser.textRenderer));
        const base = slugify(text) || 'secao';
        let id = base;
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },

      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : '';

        if (/^https?:\/\//i.test(href)) {
          return `<a href="${escapeAttr(href)}"${titleAttr} target="_blank" rel="noopener">${inner}</a>`;
        }
        if (/^(mailto|tel):/i.test(href)) return `<a href="${escapeAttr(href)}"${titleAttr}>${inner}</a>`;

        if (!href.startsWith('/') || href.startsWith('//')) {
          problems.push(`link "${href}": links para páginas do site começam com "/" (ex.: /planos/plano-fenix).`);
        }
        const post = /^\/blog\/([^/#?]+)\/?(?:[#?].*)?$/.exec(href);
        if (post && !['rss.xml', 'categoria', 'pagina'].includes(post[1]) && !slugs.has(post[1])) {
          problems.push(`link "${href}": não existe o post content/blog/${post[1]}.md.`);
        }
        // Link interno comum: o App intercepta o clique e troca a página sem recarregar.
        return `<a href="${escapeAttr(href)}"${titleAttr}>${inner}</a>`;
      },

      html({ text }: Tokens.HTML | Tokens.Tag) {
        problems.push(`HTML no corpo não é aceito (só Markdown simples): ${text.trim().slice(0, 60)}`);
        return '';
      },

      image({ href }: Tokens.Image) {
        problems.push(`imagem no corpo não é aceita (${href}). A foto do post é a do campo "cover".`);
        return '';
      },
    },
  });

  // Comentários HTML são anotações de quem escreve (ex.: os {{CONFIRMAR: ...}}).
  // Saem antes da conversão: não chegam ao HTML nem ao JavaScript publicados.
  const html = (marked.parse(markdown.replace(/<!--[\s\S]*?-->/g, '')) as string).trim();
  return { html, toc };
}

function loadPost(file: string, slugs: ReadonlySet<string>): Post {
  const name = path.basename(file);
  const fileSlug = name.replace(/\.md$/, '');
  const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
  const problems: string[] = [];

  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) throw new BlogError(name, ['falta o bloco de front matter: o arquivo começa com "---", os campos, e outra linha "---".']);

  let fm: Record<string, unknown>;
  try {
    const parsed: unknown = parseYaml(match[1]);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('o front matter não é uma lista de "campo: valor"');
    fm = parsed as Record<string, unknown>;
  } catch (error) {
    throw new BlogError(name, [`front matter com YAML inválido: ${(error as Error).message}`]);
  }

  for (const field of REQUIRED) {
    const value = fm[field];
    if (value === undefined || value === null || value === '') problems.push(`falta o campo obrigatório "${field}".`);
  }
  for (const field of Object.keys(fm)) {
    if (!ALLOWED.has(field)) problems.push(`campo desconhecido "${field}" (os campos aceitos são: ${[...ALLOWED].join(', ')}).`);
  }

  const text = (field: string): string => {
    const value = fm[field];
    if (value === undefined || value === null || value === '') return '';
    if (typeof value !== 'string') {
      problems.push(`"${field}" precisa ser um texto entre aspas.`);
      return '';
    }
    return value.trim();
  };

  const title = text('title');
  const description = text('description');
  const slug = text('slug');
  const date = text('date');
  const updated = text('updated');
  const categoryName = text('category');
  const cover = text('cover');
  const coverAlt = text('coverAlt');
  const author = text('author');

  if (title.length > TITLE_MAX) problems.push(`"title" tem ${title.length} caracteres; o limite é ${TITLE_MAX}.`);
  if (description.length > DESCRIPTION_MAX) problems.push(`"description" tem ${description.length} caracteres; o limite é ${DESCRIPTION_MAX}.`);

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fileSlug)) {
    problems.push(`o nome do arquivo precisa ser minúsculo, sem acento e separado por hífen (recebido: "${name}").`);
  }
  if (slug && slug !== fileSlug) problems.push(`"slug" ("${slug}") precisa ser igual ao nome do arquivo ("${fileSlug}").`);

  if (date && !isValidDate(date)) problems.push(`"date" precisa ser uma data real no formato "AAAA-MM-DD" (recebido: "${date}").`);
  if (updated && !isValidDate(updated)) problems.push(`"updated" precisa ser uma data real no formato "AAAA-MM-DD" (recebido: "${updated}").`);
  if (isValidDate(date) && isValidDate(updated) && updated < date) problems.push(`"updated" (${updated}) não pode ser anterior a "date" (${date}).`);

  const category = CATEGORIES.find((c) => c.name === categoryName);
  if (categoryName && !category) {
    problems.push(`"category" é "${categoryName}"; use exatamente um destes textos: ${CATEGORIES.map((c) => c.name).join(' · ')}.`);
  }

  if (cover && !(cover in IMAGES)) {
    problems.push(`"cover" é "${cover}", que não existe no catálogo de imagens. Opções: ${Object.keys(IMAGES).join(', ')}.`);
  }

  const readingTime = fm.readingTime;
  if (readingTime != null && (typeof readingTime !== 'number' || !Number.isInteger(readingTime) || readingTime < 1)) {
    problems.push(`"readingTime" precisa ser um número inteiro de minutos, sem aspas (recebido: ${JSON.stringify(readingTime)}).`);
  }

  const faq: PostContent['faq'] = [];
  if (fm.faq != null) {
    if (!Array.isArray(fm.faq)) {
      problems.push('"faq" precisa ser uma lista de itens com "q" (pergunta) e "a" (resposta).');
    } else {
      fm.faq.forEach((item: unknown, i) => {
        const entry = item as { q?: unknown; a?: unknown } | null;
        if (!entry || typeof entry.q !== 'string' || !entry.q.trim() || typeof entry.a !== 'string' || !entry.a.trim()) {
          problems.push(`"faq", item ${i + 1}: precisa de "q" e "a", os dois com texto.`);
          return;
        }
        faq.push({ question: entry.q.trim(), answer: entry.a.trim() });
      });
    }
  }

  const body = renderBody(match[2], slugs, problems);
  if (!body.html) problems.push('o corpo do post está vazio.');

  // Rede de segurança: nenhuma anotação interna pode vazar para o site.
  const published = JSON.stringify([title, description, coverAlt, author, faq, body]);
  if (published.includes('{{') || published.includes('}}')) {
    problems.push('sobrou um marcador "{{ ... }}" no texto. Anotações como {{CONFIRMAR: ...}} só podem ficar dentro de comentário HTML (<!-- ... -->), em uma linha própria.');
  }
  if (body.html.includes('<!--')) problems.push('sobrou um comentário HTML aberto ("<!--" sem o "-->" correspondente).');

  if (problems.length) throw new BlogError(name, problems);

  return {
    meta: {
      slug: fileSlug,
      title,
      description,
      date,
      updated,
      dateLabel: dateLabel(date),
      updatedLabel: dateLabel(updated),
      category: category!.name,
      categorySlug: category!.slug,
      cover: cover as PostMeta['cover'],
      coverAlt,
      author,
      readingTime: readingTime as number,
    },
    content: { ...body, faq },
  };
}

/** Lê e valida todos os posts. Do mais recente para o mais antigo. */
export function loadPosts(dir: string): Post[] {
  if (!fs.existsSync(dir)) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .sort();
  const slugs = new Set(files.map((f) => f.replace(/\.md$/, '')));
  return files
    .map((f) => loadPost(path.join(dir, f), slugs))
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || b.meta.updated.localeCompare(a.meta.updated) || a.meta.slug.localeCompare(b.meta.slug));
}

export function blogContent(root: string): Plugin {
  const dir = path.resolve(root, 'content/blog');
  let cache: Post[] | null = null;
  const posts = () => (cache ??= loadPosts(dir));

  return {
    name: 'fenix-blog-content',

    buildStart() {
      cache = null;
    },

    resolveId(request) {
      return request === INDEX_ID || request.startsWith(POST_PREFIX) ? '\0' + request : null;
    },

    load(resolved) {
      if (!resolved.startsWith('\0virtual:blog-')) return null;
      const id = resolved.slice(1);
      this.addWatchFile(dir);

      if (id === INDEX_ID) {
        const all = posts();
        const loaders = all.map((p) => `  ${JSON.stringify(p.meta.slug)}: () => import(${JSON.stringify(POST_PREFIX + p.meta.slug)}),`);
        return [
          `export const POSTS = ${JSON.stringify(all.map((p) => p.meta))};`,
          `export const POST_LOADERS = {\n${loaders.join('\n')}\n};`,
        ].join('\n');
      }

      const slug = id.slice(POST_PREFIX.length);
      const post = posts().find((p) => p.meta.slug === slug);
      if (!post) this.error(`Blog: não existe content/blog/${slug}.md`);
      this.addWatchFile(path.join(dir, `${slug}.md`));
      return `export default ${JSON.stringify(post.content)};`;
    },

    // Servidor de desenvolvimento: salvar um .md recarrega a página.
    configureServer(server) {
      server.watcher.add(dir);
      const onChange = (file: string) => {
        if (!file.startsWith(dir) || !file.endsWith('.md')) return;
        cache = null;
        for (const mod of server.moduleGraph.idToModuleMap.values()) {
          if (mod.id?.startsWith('\0virtual:blog-')) server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', onChange).on('change', onChange).on('unlink', onChange);
    },
  };
}
