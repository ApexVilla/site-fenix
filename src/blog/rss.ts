import { SITE_NAME } from '../data/site';
import { canonicalUrl } from '../seo';
import { BLOG_DESCRIPTION, BLOG_NAME, BLOG_PATH, POSTS, RSS_PATH, latestUpdate, postPath } from './posts';

/**
 * Feed RSS 2.0 do blog. Só roda no build (scripts/build.mjs grava o resultado
 * em <saída>/blog/rss.xml); não entra no JavaScript do navegador.
 */

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-10-02" → "Fri, 02 Oct 2026 00:00:00 -0300" (RFC 822, meia-noite de Brasília) */
function rfc822(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return `${weekday}, ${String(day).padStart(2, '0')} ${MONTHS[month - 1]} ${year} 00:00:00 -0300`;
}

export function rssFeed(): string {
  const updated = latestUpdate(POSTS);
  const items = POSTS.map((post) => {
    const url = canonicalUrl(postPath(post.slug));
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.description)}</description>`,
      `      <category>${escapeXml(post.category)}</category>`,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!-- Gerado por scripts/build.mjs a partir de content/blog/. Não edite à mão. -->',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${BLOG_NAME} — ${SITE_NAME}`)}</title>`,
    `    <link>${canonicalUrl(BLOG_PATH)}</link>`,
    `    <description>${escapeXml(BLOG_DESCRIPTION)}</description>`,
    '    <language>pt-BR</language>',
    updated ? `    <lastBuildDate>${rfc822(updated)}</lastBuildDate>` : null,
    `    <atom:link href="${canonicalUrl(RSS_PATH)}" rel="self" type="application/rss+xml" />`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter((line) => line !== null)
    .join('\n');
}
