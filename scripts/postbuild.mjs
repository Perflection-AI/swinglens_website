// Runs automatically after `npm run build` (the npm "postbuild" hook).
//
// Why this exists: GitHub Pages only answers "200 OK" for files that exist.
// Our pages (/about, /coaches, ...) are routes inside one React app, so they
// used to fall through to 404.html. Visitors still saw the right page, but
// Google was told "404 Not Found" and left those pages out of search.
//
// What it does:
//   1. Copies index.html to 404.html, the fallback for /invite, /f, /friend, /coach, /group links.
//   2. Writes a real HTML file for each page in PAGES. GitHub Pages serves
//      /about from about.html with a 200 and no redirect.
//   3. Writes sitemap.xml and robots.txt from the same list.
//   4. Copies CNAME so the custom domain keeps working.
//
// To publish a new page, add it to PAGES.

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const SITE_URL = 'https://perflection.ai';
const DIST = 'dist';

// Titles match what each page sets with document.title, so Google sees the
// same title whether or not it runs the page's JavaScript.
//
// Pages with a `sheet` are the Sneaky Academy marketing site, built from site/next.html: one
// HTML page whose sections open as sheets. Each URL gets its own copy that opens on its sheet,
// so every address stays the same as before. The rest are the React app (index.html).
const PAGES = [
  { path: '/', sheet: '' }, // keeps the default title from index.html
  { path: '/students', sheet: 'golfers', title: 'For Golfers | Sneaky Academy' },
  { path: '/coaches', sheet: 'coaches', title: 'For Coaches | Sneaky Academy' },
  { path: '/about', sheet: 'about', title: 'About | Sneaky Academy' },
  { path: '/golfti', sheet: 'golfti', title: 'Golf Personality Test | Sneaky Academy' },
  { path: '/leaderboard', sheet: 'leaderboard', title: 'Leaderboard | Sneaky Academy' },
  { path: '/contact', sheet: 'contact', title: 'Contact | Sneaky Academy' },
  { path: '/legal/privacy', title: 'Privacy Policy | Perflection AI' },
  { path: '/legal/terms', title: 'Terms and Conditions | Perflection AI' },
];

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const indexFile = join(DIST, 'index.html');
const template = readFileSync(indexFile, 'utf8');

if (!/<title>[\s\S]*?<\/title>/.test(template) || !template.includes('</head>')) {
  throw new Error('postbuild: dist/index.html is missing <title> or </head>; cannot write page files.');
}

// 1. Fallback for links that are not real pages (invites, shared feedback).
//    Left identical to the build output, with no canonical tag.
writeFileSync(join(DIST, '404.html'), template);

// 2. One real file per page, each with its own title and canonical URL.
for (const page of PAGES.filter((p) => p.sheet === undefined)) {
  let html = template;
  if (page.title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  }
  html = html.replace('</head>', `  <link rel="canonical" href="${SITE_URL}${page.path}" />\n  </head>`);

  const file = page.path === '/' ? indexFile : join(DIST, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// 2b. The marketing pages, from site/next.html.
const nextSource = readFileSync('site/next.html', 'utf8');
const defaultTitle = (template.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || 'Sneaky Academy';
const description = (template.match(/<meta name="description"[^>]*>/) || [])[0] || '';
// The consent and Google Analytics bootstrap: the first inline script in index.html's <head>.
const headScript = (template.match(/<head>\s*(<script>[\s\S]*?<\/script>)/) || [])[1];
const analyticsFile = readdirSync(join(DIST, 'assets')).find((f) => /^next-analytics-.*\.js$/.test(f));
if (!headScript || !analyticsFile || !/<title>[\s\S]*?<\/title>/.test(nextSource)) {
  throw new Error('postbuild: missing the analytics bootstrap, next-analytics bundle or site/next.html title.');
}
const SHEET_PATHS = Object.fromEntries(PAGES.filter((p) => p.sheet).map((p) => [p.sheet, p.path]));
const sheetTitles = Object.fromEntries(PAGES.filter((p) => p.sheet).map((p) => [p.sheet, p.title]));

let nextBase = nextSource
  .replace(/<meta name="robots"[^>]*>\s*/g, '')
  .replace(/<meta name="claude:search"[^>]*>\s*/g, '')
  // The artifact footer line ("Concept site ... Build N") is for the preview only.
  .replace(/<span>[^<]*Build \d+<\/span>/, '')
  // Links between sections become real paths, so crawlers follow the same URLs as before.
  .replace(/href="#\/(golfers|coaches|about|contact|golfti|leaderboard)"/g, (m, k) => `href="${SHEET_PATHS[k]}"`)
  .replace(/href="https:\/\/perflection\.ai\/legal\/(privacy|terms)" target="_blank" rel="noopener"/g, 'href="/legal/$1"');
if (/Build \d+/.test(nextBase)) throw new Error('postbuild: preview footer still in site/next.html output.');

for (const page of PAGES.filter((p) => p.sheet !== undefined)) {
  const title = page.title || defaultTitle;
  const head =
    `<head>\n${headScript}\n<script>window.__NEXT_PATHS__=1;window.__NEXT_TITLES__=${JSON.stringify(sheetTitles)};</script>\n`;
  let html = nextBase
    .replace(/<head>/, () => head)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>\n${description}\n<link rel="canonical" href="${SITE_URL}${page.path}" />`)
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => `<script type="module" src="/assets/${analyticsFile}"></script>\n</body>`);
  const file = page.path === '/' ? indexFile : join(DIST, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// 3. sitemap.xml and robots.txt
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...PAGES.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);

const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n');
writeFileSync(join(DIST, 'robots.txt'), robots);

// 4. Custom domain
if (existsSync('public/CNAME')) {
  copyFileSync('public/CNAME', join(DIST, 'CNAME'));
}

console.log(`postbuild: wrote 404.html, ${PAGES.length} page files, sitemap.xml and robots.txt`);
