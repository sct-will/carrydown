// Runs the Equal Access Accessibility Checker (the accessibility-checker package) over the same bounded page set as tests/a11y.mjs and
// fails on any finding at the violation level. It is not part of `npm test`: the checker downloads its
// rule archive from its publisher on every run and installs its own browser, so a run depends on the network.
// The checker reports more than axe does, among them "Content is not within a landmark element"
// (aria_content_in_landmark) and "Element with complementary role does not have a label"
// (aria_complementary_labelled). Potential violations and recommendations are listed, not failed.
//
// Install the checker without adding it to package.json, then run after `npm run build`:
//   npm install --no-save accessibility-checker@4.0.35
//   npm run test:equal-access
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { startPreview } from './lib.mjs';
import { localeCodes } from '../src/i18n/locales.mjs';
import { siteRoutes, englishDocsRoutes, localeDocsRoute, otherLocales, requireBuilt } from './sets.mjs';

let aChecker;
try {
  aChecker = await import('accessibility-checker');
} catch {
  console.error('equal-access: the checker is not installed. Run: npm install --no-save accessibility-checker@4.0.35');
  process.exit(2);
}

// The checker reads its settings from .achecker.yml in the working folder and writes its reports
// there, so it runs from a temporary folder.
const work = mkdtempSync(join(tmpdir(), 'equal-access-'));
writeFileSync(
  join(work, '.achecker.yml'),
  ['ruleArchive: latest', 'policies:', '  - IBM_Accessibility', 'failLevels:', '  - violation', 'reportLevels:', '  - violation', '  - potentialviolation', 'outputFormat:', '  - json', `outputFolder: ${join(work, 'results')}`, ''].join('\n'),
);
process.chdir(work);

const routes = requireBuilt([
  ...localeCodes.flatMap((l) => siteRoutes(l)),
  ...englishDocsRoutes(),
  ...otherLocales.map(localeDocsRoute),
]);
const { origin, stop } = await startPreview(2);
const browser = await chromium.launch();
let violations = 0;
let potential = 0;

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  for (const route of routes) {
    await page.goto(origin + route, { waitUntil: 'networkidle' });
    // The page's timed animations (the hero rising on load) end first, so contrast is measured on the
    // final state.
    await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.timeline instanceof DocumentTimeline).map((a) => a.finished.catch(() => {}))));
    const { report } = await aChecker.getCompliance(page, `page${route.replace(/\W+/g, '_') || '_root'}`);
    for (const r of report.results ?? []) {
      if (r.level === 'violation') {
        violations++;
        console.error(`FAIL ${route} ${r.ruleId}: ${r.message}\n       ${r.path?.dom}`);
      } else if (r.level === 'potentialviolation') potential++;
    }
  }
} finally {
  await aChecker.close();
  await browser.close();
  await stop();
}

console.log(`equal-access: ${routes.length} page(s), ${violations} violation(s), ${potential} potential violation(s) to review by hand`);
if (violations) process.exit(1);
