// Runs axe-core over a bounded set of built pages and fails on any violation.
// The rules are the WCAG 2.0, 2.1 and 2.2 level A and AA sets, plus axe's landmark rules from its
// best-practice set: all content inside a landmark (region), each landmark distinguishable by its role
// and name (landmark-unique), complementary landmarks at the top level, and one banner, one main and
// one contentinfo. The rest of the best-practice set is not run: it flags the empty first header cell of
// some tables in the repository's Markdown, which is the docs' text, not the site's. Run after
// `npm run build`.
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { startPreview } from './lib.mjs';
import { localeCodes } from '../src/i18n/locales.mjs';
import { siteRoutes, englishDocsRoutes, localeDocsRoute, otherLocales, requireBuilt } from './sets.mjs';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const landmarkRules = [
  'region',
  'landmark-unique',
  'landmark-complementary-is-top-level',
  'landmark-banner-is-top-level',
  'landmark-contentinfo-is-top-level',
  'landmark-main-is-top-level',
  'landmark-no-duplicate-banner',
  'landmark-no-duplicate-contentinfo',
  'landmark-no-duplicate-main',
  'landmark-one-main',
];
// A bounded set, so the run takes minutes even with hundreds of docs pages: the five site pages in every
// locale, every English docs page and the setup docs page in each other locale. The site has one theme,
// light.
const sitePages = requireBuilt(localeCodes.flatMap((l) => siteRoutes(l)));
const docsPages = requireBuilt([...englishDocsRoutes(), ...otherLocales.map(localeDocsRoute)]);
const plan = { light: [...sitePages, ...docsPages] };
const themes = Object.keys(plan);
const routes = [...new Set([...sitePages, ...docsPages])];
const { origin, stop } = await startPreview(3);
const browser = await chromium.launch();
let violations = 0;
let scans = 0;

try {
  for (const theme of themes) {
    const context = await browser.newContext({ colorScheme: theme, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    for (const route of plan[theme]) {
      await page.goto(origin + route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      // The page's timed animations (the hero rising on load) end before the audit, so it sees every
      // element in its final state. Scroll-driven animations have no end and are left alone.
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.timeline instanceof DocumentTimeline).map((a) => a.finished.catch(() => {}))));
      const result = await new AxeBuilder({ page })
        .options({ runOnly: { type: 'tag', values: tags }, rules: Object.fromEntries(landmarkRules.map((r) => [r, { enabled: true }])) })
        .analyze();
      // The landmark rules must have run, or a change in axe's options could drop them unnoticed.
      const ran = new Set([...result.passes, ...result.violations, ...result.incomplete, ...result.inapplicable].map((r) => r.id));
      for (const r of landmarkRules) if (!ran.has(r)) { violations++; console.error(`FAIL ${route} the rule ${r} did not run`); }
      scans++;
      for (const v of result.violations) {
        violations += v.nodes.length;
        console.error(`FAIL ${route} (${theme}) ${v.id} [${v.impact}] ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.error(`       ${n.target.join(' ')}\n       ${n.failureSummary?.split('\n').slice(0, 2).join(' ')}`);
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
  await stop();
}

console.log(`a11y: ${routes.length} page(s), ${scans} scans (${sitePages.length} site pages, ${docsPages.length} docs pages), ${violations} violation(s)`);
if (violations) process.exit(1);
