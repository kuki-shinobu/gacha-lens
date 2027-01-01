import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '../../../..');

function joinBase(base: string, subpath: string): string {
  const b = base.endsWith('/') ? base.slice(0, -1) : base;
  const s = subpath.startsWith('/') ? subpath : `/${subpath}`;
  return `${b}${s}`;
}

/**
 * Rewrites GitHub <picture> dark/light SVG embeds into dual <img> elements
 * driven by our site's explicit [data-theme] attribute (dark-first default),
 * and rewrites relative ./assets/... URLs to base-aware /docs-assets/<game>/...
 */
function rewriteThemedPictures(md: string, game: string, base: string): string {
  const pictureRe =
    /<picture>\s*<source[^>]*prefers-color-scheme:\s*dark[^>]*srcset="\.\/assets\/([^"]+)"[^>]*>\s*<source[^>]*prefers-color-scheme:\s*light[^>]*srcset="\.\/assets\/([^"]+)"[^>]*>\s*<img[^>]*alt="([^"]*)"[^>]*>\s*<\/picture>/g;

  return md.replace(pictureRe, (_match, darkFile: string, lightFile: string, alt: string) => {
    const darkSrc = joinBase(base, `/docs-assets/${game}/${darkFile}`);
    const lightSrc = joinBase(base, `/docs-assets/${game}/${lightFile}`);
    return [
      '<figure class="themed-chart">',
      `  <img class="chart-img chart-dark" src="${darkSrc}" alt="${alt}" loading="lazy" decoding="async" />`,
      `  <img class="chart-img chart-light" src="${lightSrc}" alt="${alt}" loading="lazy" decoding="async" />`,
      '</figure>',
    ].join('\n');
  });
}

/**
 * Converts GitHub Flavored Markdown alert blockquotes (> [!NOTE] / > [!IMPORTANT])
 * into semantic styled <aside> callouts after HTML compilation.
 */
function transformGithubAlerts(html: string): string {
  const alertMap: Record<string, { label: string; cls: string }> = {
    NOTE: { label: 'Note', cls: 'callout-note' },
    IMPORTANT: { label: 'Important', cls: 'callout-important' },
    TIP: { label: 'Tip', cls: 'callout-tip' },
    WARNING: { label: 'Warning', cls: 'callout-warning' },
  };

  return html.replace(
    /<blockquote>\s*<p>\[!(NOTE|IMPORTANT|TIP|WARNING)\](?:<br\s*\/?>|\n)?([\s\S]*?)<\/blockquote>/g,
    (_match, kind: string, rest: string) => {
      const meta = alertMap[kind] ?? { label: kind, cls: 'callout-note' };
      return `<aside class="callout ${meta.cls}"><div class="callout-title">${meta.label}</div><div class="callout-body"><p>${rest}</div></aside>`;
    }
  );
}

/**
 * Wraps bare <table> elements in a horizontal scroll container so wide probability
 * tables remain clean and readable on narrow viewports.
 */
function wrapTables(html: string): string {
  return html
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

/**
 * Rewrites relative Markdown cross-links (./gacha-math.md, ./usd-value.md)
 * to their rendered Astro routes, preserving any hash anchors.
 */
function rewriteRelativeDocLinks(md: string, game: string, base: string): string {
  const routeMap: Record<string, string> = {
    'gacha-math.md': joinBase(base, `/${game}/math/`),
    'usd-value.md': joinBase(base, `/${game}/usd-value/`),
  };

  return md.replace(
    /\]\(\.\/(gacha-math\.md|usd-value\.md)(#[^)]*)?\)/g,
    (_match, file: string, hash: string | undefined) => {
      const target = routeMap[file] ?? `./${file}`;
      return `](${target}${hash ?? ''})`;
    }
  );
}

/**
 * Converts GitHub-style fenced ```math blocks into $$ ... $$ display math blocks
 * so remark-math + rehype-katex renders them identically to $$ blocks.
 */
function normalizeFencedMath(md: string): string {
  return md.replace(/```math\r?\n([\s\S]*?)```/g, (_match, body: string) => {
    return `$$\n${body.trim()}\n$$`;
  });
}

export async function renderGameDoc(
  game: 'endfield' | 'wuwa',
  filename: 'gacha-math.md' | 'usd-value.md',
  base: string
): Promise<{ html: string; title: string }> {
  const mdPath = path.join(repoRoot, 'docs', game, filename);
  const raw = fs.readFileSync(mdPath, 'utf-8');

  const h1Match = raw.match(/^#\s+(.+)$/m);
  const title = h1Match?.[1]?.replace(/\*/g, '') ?? `${game} ${filename}`;

  const preprocessed = normalizeFencedMath(
    rewriteRelativeDocLinks(rewriteThemedPictures(raw, game, base), game, base)
  );

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeKatex)
    .use(rehypeStringify)
    .process(preprocessed);

  const html = wrapTables(transformGithubAlerts(String(file)));
  return { html, title };
}

export async function renderGameMathDoc(
  game: 'endfield' | 'wuwa',
  base: string
): Promise<{ html: string; title: string }> {
  return renderGameDoc(game, 'gacha-math.md', base);
}
