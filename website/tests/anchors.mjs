// Every link to a heading lands on a heading. For each built page in every locale it reads the links that
// carry a #fragment and point inside the site, and expects an element with that id in the built target
// page. This covers the FAQ's "more" links, which name a heading of a docs page in the reader's language,
// and every link between docs pages, whose headings are translated and slugged by the site's own rules.
// It names the FAQ "more" links it checked, so a FAQ that lost them cannot pass unnoticed. Run after
// `npm run build`. It reads dist/ and starts no server.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { dist, basePath, listRoutes } from './lib.mjs';
import { localeCodes, defaultLocale } from '../src/i18n/locales.mjs';

const routes = listRoutes();
const ids = new Map();
/** The ids of a built page, or null when the path is not a built page. */
function idsOf(path) {
  if (!path.startsWith(`${basePath}/`) || !path.endsWith('/')) return null;
  if (!ids.has(path)) {
    const file = join(dist, path.slice(basePath.length), 'index.html');
    ids.set(path, existsSync(file) ? new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) : null);
  }
  return ids.get(path);
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
let checked = 0;
let failures = 0;
const faqMore = new Map(localeCodes.map((l) => [l, 0]));

for (const route of routes) {
  const html = readFileSync(join(dist, route.slice(basePath.length), 'index.html'), 'utf8');
  const page = new URL(route, 'http://site.test');
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]*#[^"]*)"[^>]*>/g)) {
    const url = new URL(decode(m[1]), page);
    if (url.origin !== page.origin) continue;
    const fragment = decodeURIComponent(url.hash.slice(1));
    if (!fragment || fragment === '_top') continue;
    const target = idsOf(decodeURI(url.pathname));
    if (target === null) continue; // Not a page, or not built: routes.mjs reports a missing page.
    checked++;
    if (!target.has(fragment)) {
      failures++;
      console.error(`FAIL ${route} links ${url.pathname}#${fragment}, which has no element with that id`);
    }
  }
  // The FAQ's "more" links, counted per locale.
  if (/\/faq\/$/.test(route)) {
    const locale = localeCodes.find((l) => l !== defaultLocale && route === `${basePath}/${l}/faq/`) ?? (route === `${basePath}/faq/` ? defaultLocale : null);
    if (locale) {
      const more = [...html.matchAll(/<p class="faq-more"[^>]*>\s*<a\s[^>]*?href="([^"]*)"/g)].filter((x) => x[1].includes('/docs/') && x[1].includes('#'));
      faqMore.set(locale, more.length);
    }
  }
}

const counts = [...faqMore.values()];
if (counts.some((n) => n === 0) || new Set(counts).size !== 1) {
  failures++;
  console.error(`FAIL the FAQ in each locale should link the same number of docs headings: ${JSON.stringify(Object.fromEntries(faqMore))}`);
}

console.log(`anchors: ${checked} links to a heading checked, ${counts[0] ?? 0} FAQ docs links per locale, ${failures} failure(s)`);
if (failures) process.exit(1);
