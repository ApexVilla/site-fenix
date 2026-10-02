#!/usr/bin/env node
/**
 * Build de produção da Fênix Funerária: site estático pré-renderizado (SSG).
 *
 *   npm run build                          → grava em dist/
 *   FENIX_OUT_DIR=/tmp/teste npm run build → grava em outra pasta
 *
 * ATENÇÃO: na pasta de produção (/root/apexvilla/sites/fenix) o nginx serve
 * dist/ diretamente — lá, `npm run build` É o deploy. Para testar sem publicar,
 * use sempre FENIX_OUT_DIR apontando para fora do projeto.
 *
 * Etapas:
 *  1. build do cliente (JS com hash + cópia de public/); o CSS é embutido no
 *     HTML e o JavaScript passa a carregar depois da primeira pintura;
 *  2. build SSR de src/entry-server.tsx numa pasta temporária;
 *  3. para cada rota de src/pages/, renderiza o HTML e grava
 *     <saída>/<rota>/index.html com o <head> próprio da página;
 *  4. grava 404.html, as cópias dos endereços alternativos, o feed RSS do blog
 *     (blog/rss.xml) e o sitemap.xml;
 *  5. confere os links internos de todas as páginas e avisa dos quebrados.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(ROOT, process.env.FENIX_OUT_DIR || 'dist');
const SSR_DIR = path.join(ROOT, 'node_modules', '.fenix-ssr');

const today = new Date().toISOString().slice(0, 10);

/** Data do último commit que tocou o arquivo — vira o <lastmod> do sitemap. */
function lastCommitDate(file) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: ROOT, encoding: 'utf8' }).trim();
    return out || today;
  } catch {
    return today;
  }
}

/** "./pages/blog/[slug].page.tsx" → "src/pages/blog/[slug].page.tsx" (chave do manifesto do Vite) */
const manifestKey = (file) => path.posix.join('src', file.replace(/^\.\//, ''));

/** Todos os chunks que um arquivo de entrada importa estaticamente (ele incluso). */
function staticClosure(manifest, key, seen = new Set()) {
  const chunk = manifest[key];
  if (!chunk || seen.has(key)) return seen;
  seen.add(key);
  for (const dep of chunk.imports ?? []) staticClosure(manifest, dep, seen);
  return seen;
}

function writeFile(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

/**
 * Embute o CSS no próprio HTML.
 *
 * Como <link rel="stylesheet">, o CSS é uma segunda requisição que bloqueia a
 * primeira pintura — no 4G fraco, cerca de meio segundo de tela em branco com
 * o HTML já em mãos. O arquivo inteiro tem ~15 kB comprimido; embutido, a
 * página pinta assim que o HTML chega. A navegação interna não recarrega o
 * HTML, então o custo é pago uma vez por visita.
 */
function inlineCss(html) {
  return html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (tag, href) => {
    const css = fs.readFileSync(path.join(OUT, href), 'utf8').trim();
    if (css.includes('</style')) return tag;
    // O arquivo fica no disco: o __vitePreload do Vite ainda o lista como
    // dependência de import() dinâmicos, e apagá-lo faz esses imports falharem
    // com 404. Já aplicado pelo <style>, o navegador não o baixa no carregamento.
    return `<style>${css}</style>`;
  });
}

/**
 * Tira do HTML a <script type="module"> e os modulepreload que o Vite injeta.
 *
 * O HTML já chega completo: o JavaScript só "liga" a página (menu, sanfona,
 * modal, navegação sem recarregar). Carregado do jeito padrão, ele começa a
 * baixar junto com o HTML e disputa a banda — no 4G fraco — com o que o
 * visitante vê primeiro: o texto, as fontes e a foto do topo. O build troca
 * essas tags por um carregador mínimo (ver `loaderScript`) que só dispara
 * depois da primeira pintura.
 */
function stripModuleTags(html) {
  return html
    .replace(/\s*<script type="module"[^>]*src="[^"]+"[^>]*><\/script>/g, '')
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
}

/**
 * Carregador do JavaScript: espera a primeira pintura com conteúdo (ou o
 * primeiro toque, o que vier antes) e então pede todos os pedaços da página em
 * paralelo, com prioridade baixa de rede; o `import()` final reaproveita o que
 * o preload já baixou.
 *
 * "Primeira pintura" aqui é a entrada `first-contentful-paint` da Paint Timing
 * API — o momento em que o conteúdo de fato apareceu na tela. Onde a API não
 * existe, vale o segundo requestAnimationFrame. O setTimeout de 3 s cobre aba
 * aberta em segundo plano, onde nada disso dispara.
 */
function loaderScript(entry, chunks) {
  const all = JSON.stringify([...chunks, entry]);
  return (
    '<script>(function(){var s=0,d=document,c=' + all + ';' +
    'function g(){if(s++)return;c.forEach(function(h){var l=d.createElement("link");l.rel="modulepreload";l.crossOrigin="anonymous";l.fetchPriority="low";l.href=h;d.head.appendChild(l)});import(' + JSON.stringify(entry) + ')}' +
    'try{new PerformanceObserver(function(e){e.getEntriesByName("first-contentful-paint").length&&g()}).observe({type:"paint",buffered:true})}' +
    'catch(e){requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(g,0)})})}' +
    'setTimeout(g,3000);["pointerdown","keydown","touchstart"].forEach(function(e){addEventListener(e,g,{once:true,passive:true})})})()</script>'
  );
}

/**
 * Links internos (`href="/..."`) que não levam a nenhuma página gerada nem a
 * um arquivo da saída. `pages` é o mapa caminho → HTML das rotas renderizadas.
 */
function brokenLinks(pages, aliases) {
  const known = new Set([...pages.keys(), ...aliases]);
  const broken = [];
  for (const [from, html] of pages) {
    const body = html.slice(html.indexOf('<div id="root"'));
    const seen = new Set();
    for (const [, raw] of body.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/g)) {
      if (raw.startsWith('//')) continue;
      const target = decodeURI(raw.split(/[?#]/)[0]).replace(/\/+$/, '') || '/';
      if (seen.has(target) || known.has(target)) continue;
      seen.add(target);
      const file = path.join(OUT, target);
      if (fs.existsSync(file) && fs.statSync(file).isFile()) continue;
      broken.push({ from, href: raw });
    }
  }
  return broken;
}

const outputFile = (route) => (route === '/' ? path.join(OUT, 'index.html') : path.join(OUT, route, 'index.html'));

async function main() {
  console.log(`\n▸ Saída: ${OUT}\n`);

  // 1. Cliente
  await build({ root: ROOT, build: { outDir: OUT, emptyOutDir: true } });

  // 2. Servidor (só para gerar HTML; nunca é publicado)
  await build({
    root: ROOT,
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.tsx', outDir: SSR_DIR, emptyOutDir: true, manifest: false, copyPublicDir: false },
  });

  const server = await import(pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href);
  const template = stripModuleTags(inlineCss(fs.readFileSync(path.join(OUT, 'index.html'), 'utf8')));
  const manifestFile = path.join(OUT, '.vite', 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));

  // Pedaços que toda página usa: a entrada e as dependências estáticas dela.
  const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
  const entryFile = '/' + manifest[entryKey].file;
  const entryClosure = staticClosure(manifest, entryKey);

  /**
   * Todos os pedaços de JavaScript de uma página, para baixar em paralelo.
   * `dataModules` são os módulos que a página carrega por `load()` (o HTML de
   * um post do blog, por exemplo): sem eles aqui, o pedaço de dados só seria
   * pedido depois de o da página chegar — uma ida e volta a mais no 4G.
   */
  function pageChunks(file, dataModules = []) {
    const all = new Set([...entryClosure, ...staticClosure(manifest, manifestKey(file))]);
    for (const id of dataModules) {
      if (!manifest[id]) throw new Error(`dataModules: o módulo "${id}" (de ${file}) não está no build do cliente.`);
      staticClosure(manifest, id, all);
    }
    return [...all].map((k) => '/' + manifest[k].file).filter((f) => f !== entryFile);
  }

  if (!/<!--seo:start-->[\s\S]*<!--seo:end-->/.test(template) || !template.includes('<div id="root"><!--app-html--></div>')) {
    throw new Error('index.html perdeu os marcadores <!--seo:start/end--> ou <!--app-html-->.');
  }

  function page(rendered) {
    return template
      .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, () => rendered.head)
      .replace('<div id="root"><!--app-html--></div>', () => `<div id="root" data-ssr="${rendered.path}">${rendered.html}</div>`)
      .replace('</body>', () => `  ${loaderScript(entryFile, pageChunks(rendered.file, rendered.dataModules))}\n  </body>`);
  }

  // 3. Rotas
  const paths = await server.listStaticPaths();
  const sitemap = [];
  const byPath = new Map();

  for (const route of paths) {
    const rendered = await server.renderPage(route);
    if (rendered.notFound) throw new Error(`A rota ${route} foi listada mas resolveu como 404.`);
    const html = page(rendered);
    byPath.set(rendered.path, html);
    writeFile(outputFile(rendered.path), html);
    if (rendered.sitemap) {
      sitemap.push({ ...rendered.sitemap, lastmod: rendered.sitemap.lastmod ?? lastCommitDate(manifestKey(rendered.file)) });
    }
    console.log(`  ✓ ${rendered.path}${rendered.noindex ? '  (noindex)' : ''}`);
  }

  // 4a. Endereços alternativos: cópia do HTML canônico (o canonical aponta para a URL principal)
  for (const [alias, target] of Object.entries(server.ALIASES)) {
    const html = byPath.get(target);
    if (!html) throw new Error(`ALIASES: ${alias} aponta para ${target}, que não existe.`);
    writeFile(outputFile(alias), html);
    console.log(`  ✓ ${alias}  → ${target}`);
  }

  // 4b. Página 404
  const notFound = await server.renderPage('/__nao-encontrada__');
  writeFile(path.join(OUT, '404.html'), page(notFound));
  console.log('  ✓ /404.html');

  // 4c. Feed RSS do blog (gerado dos mesmos metadados da listagem)
  writeFile(path.join(OUT, 'blog', 'rss.xml'), server.rssFeed());
  console.log('  ✓ /blog/rss.xml');

  // 4d. Sitemap
  sitemap.sort((a, b) => (b.priority ?? 0.5) - (a.priority ?? 0.5) || a.loc.localeCompare(b.loc));
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!-- Gerado por scripts/build.mjs a partir de src/pages/. Não edite à mão. -->',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemap.map((u) =>
      [
        '  <url>',
        `    <loc>${u.loc}</loc>`,
        `    <lastmod>${u.lastmod}</lastmod>`,
        u.changefreq ? `    <changefreq>${u.changefreq}</changefreq>` : null,
        u.priority != null ? `    <priority>${u.priority.toFixed(1)}</priority>` : null,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n'),
    ),
    '</urlset>',
    '',
  ].join('\n');
  writeFile(path.join(OUT, 'sitemap.xml'), xml);
  console.log(`  ✓ /sitemap.xml  (${sitemap.length} URLs)`);

  // 5. Links internos: um endereço digitado errado num post ou numa página
  // viraria um 404 silencioso. Só avisa — não derruba o build.
  const broken = brokenLinks(byPath, Object.keys(server.ALIASES));
  if (broken.length) {
    console.warn(`\n⚠ ${broken.length} link(s) interno(s) apontam para uma página que não existe:`);
    for (const { from, href } of broken) console.warn(`    ${from}  →  ${href}`);
  }

  // O manifesto e o bundle de servidor são ferramentas do build, não do site.
  fs.rmSync(path.join(OUT, '.vite'), { recursive: true, force: true });
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(`\n✓ ${paths.length} páginas pré-renderizadas em ${OUT}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
