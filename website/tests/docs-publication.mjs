// Checks that the docs generator publishes only the approved pages. It builds a small repository in a
// temporary folder with every listed page and one unlisted maintainer note, runs the generator into
// another temporary folder and expects: the listed pages in the manifest and the content, no trace of
// the note in any generated file or locale, and a build that stops when a listed page is missing. It
// also checks the translation names: docs/i18n/<locale>/documentation.md and sample.md are published as
// that locale's Documentation and Sample pages, with their links and images resolved from the
// translation's own folder, while README.md in a locale folder stays the folder note and is never a page.
// It needs no built dist/.
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { LOCALES, PUBLIC_PAGES, generate } from '../scripts/build-docs.mjs';

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`FAIL ${msg}`);
};

const tmp = mkdtempSync(join(tmpdir(), 'docs-publication-'));
const repo = join(tmp, 'repo');
const out = join(tmp, 'out');
const put = (rel, text) => {
  mkdirSync(dirname(join(repo, rel)), { recursive: true });
  writeFileSync(join(repo, rel), text);
};

let files = [];
try {
  // Every listed page, so the build can succeed: README.md, docs/setup.md, docs/plan-owner-guide.md, the
  // Reference pages and the sample README.
  for (const p of PUBLIC_PAGES) put(p.source, `# Page ${p.slug}\n\nThe ${p.slug} page.\n`);
  // A maintainer note that is not listed, and a translation of it.
  put('docs/maintainer-notes.md', '# Maintainer notes\n\nNot for the public site.\n');
  put('docs/i18n/de/maintainer-notes.md', '# Notizen\n\nNicht öffentlich.\n');
  // Images: one beside the sample README, one beside the German translations.
  const png = Buffer.from('89504e470d0a1a0a', 'hex');
  mkdirSync(join(repo, 'sample/expense-approvals/images'), { recursive: true });
  writeFileSync(join(repo, 'sample/expense-approvals/images/board.png'), png);
  mkdirSync(join(repo, 'docs/i18n/de/images'), { recursive: true });
  writeFileSync(join(repo, 'docs/i18n/de/images/tafel.png'), png);
  // German translations of the README, the sample README and the setup page, with links written from
  // docs/i18n/de/ as the translation brief says, one link kept as the English file wrote it, and the folder note.
  put(
    'docs/i18n/de/documentation.md',
    '# carrydown\n\nDie deutsche Dokumentation.\n\n[Einrichtung](../../setup.md#erste-schritte) und [Beispiel](../../../sample/expense-approvals/README.md), [Skript](../../../scripts/selftest.py), ![Tafel](images/tafel.png)\n',
  );
  put(
    'docs/i18n/de/sample.md',
    '# Beispiel\n\nDas deutsche Beispiel.\n\n![Board](../../../sample/expense-approvals/images/board.png) [Doku](../../../README.md) [Einrichtung](../../setup.md) [Plan](../../../sample/expense-approvals/plan.md) [Geschwister](documentation.md#start) [Einrichtung2](setup.md#oben) ![Alt](images/board.png)\n',
  );
  put('docs/i18n/de/setup.md', '# Einrichtung\n\nDie deutsche Einrichtung.\n\n[Doku](../../../README.md) [Methode](../../method.md) [Beispiel](../../../sample/expense-approvals/)\n');
  put('docs/i18n/de/README.md', '# Ordnernotiz FOLDERNOTE\n\nKeine Seite.\n');

  const manifest = generate({ repo, out });
  const walk = (d) => {
    for (const n of readdirSync(d).sort()) {
      const f = join(d, n);
      if (statSync(f).isDirectory()) walk(f);
      else files.push(relative(out, f).split('\\').join('/'));
    }
  };
  walk(out);

  // The listed pages are published.
  const slugs = manifest.pages.map((p) => p.slug);
  const approved = [
    'docs',
    'docs/setup',
    'docs/plan-owner-guide',
    'docs/delivery-modes',
    'docs/derive-the-date',
    'docs/enterprise-security',
    'docs/inputs',
    'docs/install-options',
    'docs/method',
    'docs/organization-setup',
    'docs/recovery',
    'docs/security',
    'docs/troubleshooting',
    'docs/sample',
  ];
  if (JSON.stringify(slugs) !== JSON.stringify(approved)) fail(`the published pages are not the approved list:\n  ${slugs.join('\n  ')}`);
  for (const slug of ['docs/setup', 'docs/method', 'docs/sample']) {
    if (!slugs.includes(slug)) fail(`the manifest has no page ${slug}`);
    if (!files.includes(`src/content/docs/${slug}.md`)) fail(`no generated content for ${slug}`);
  }
  if (!manifest.groups.find((g) => g.id === 'reference')?.slugs.includes('docs/method')) fail('docs/method is not in the Reference group');

  // The unlisted note is nowhere: not in a file name, not in a file, in English or any locale.
  if (!LOCALES.every((l) => files.some((f) => f.startsWith(`src/content/docs/${l.toLowerCase()}/docs/`)))) fail('a locale has no generated pages');
  for (const f of files) {
    if (/maintainer-notes/i.test(f)) fail(`a generated file is named for the unlisted page: ${f}`);
    else if (/maintainer-notes/i.test(readFileSync(join(out, f), 'utf8'))) fail(`a generated file names the unlisted page: ${f}`);
  }

  // The translated README and sample README are the German Documentation and Sample pages.
  const content = (rel) => (files.includes(rel) ? readFileSync(join(out, rel), 'utf8') : '');
  const de = (slug) => manifest.localized.find((l) => l.locale === 'de' && l.slug === slug);
  for (const [slug, source, rel, text] of [
    ['docs', 'docs/i18n/de/documentation.md', 'src/content/docs/de/docs/index.md', 'Die deutsche Dokumentation.'],
    ['docs/sample', 'docs/i18n/de/sample.md', 'src/content/docs/de/docs/sample.md', 'Das deutsche Beispiel.'],
    ['docs/setup', 'docs/i18n/de/setup.md', 'src/content/docs/de/docs/setup.md', 'Die deutsche Einrichtung.'],
  ]) {
    const entry = de(slug);
    if (!entry || entry.fallback || entry.source !== source) fail(`de ${slug} is not published from ${source}: ${JSON.stringify(entry)}`);
    if (!content(rel).includes(text)) fail(`${rel} does not hold the translation`);
    if (!content(rel).includes('Diese Übersetzung wird noch von Muttersprachlern geprüft.')) fail(`${rel} has no pending review note`);
  }
  if (de('docs')?.title !== 'Dokumentation') fail(`the German Documentation page is titled ${de('docs')?.title}, not Dokumentation`);
  if (!de('docs/method')?.fallback) fail('de docs/method has no translation and should be the English page with a note');
  if (!LOCALES.filter((l) => l !== 'de').every((l) => manifest.localized.find((x) => x.locale === l && x.slug === 'docs')?.fallback)) {
    fail('a locale without documentation.md does not fall back to the English README');
  }
  const expectLink = (rel, link) => {
    if (!content(rel).includes(link)) fail(`${rel} has no link ${link}`);
  };
  expectLink('src/content/docs/de/docs/index.md', '](setup/#erste-schritte)');
  expectLink('src/content/docs/de/docs/index.md', '](sample/)');
  expectLink('src/content/docs/de/docs/index.md', '](https://github.com/sct-will/carrydown/blob/main/scripts/selftest.py)');
  expectLink('src/content/docs/de/docs/index.md', '](../../../../assets/docs/docs/i18n/de/images/tafel.png)');
  expectLink('src/content/docs/de/docs/sample.md', '](../../../../assets/docs/sample/expense-approvals/images/board.png)');
  expectLink('src/content/docs/de/docs/sample.md', '[Doku](../)');
  expectLink('src/content/docs/de/docs/sample.md', '[Einrichtung](../setup/)');
  expectLink('src/content/docs/de/docs/sample.md', '](https://github.com/sct-will/carrydown/blob/main/sample/expense-approvals/plan.md)');
  // A link to a sibling translation lands on that locale's page too.
  expectLink('src/content/docs/de/docs/sample.md', '[Geschwister](../#start)');
  expectLink('src/content/docs/de/docs/sample.md', '[Einrichtung2](../setup/#oben)');
  expectLink('src/content/docs/de/docs/setup.md', '[Doku](../)');
  expectLink('src/content/docs/de/docs/setup.md', '[Methode](../method/)');
  expectLink('src/content/docs/de/docs/setup.md', '[Beispiel](../sample/)');
  for (const img of ['sample/expense-approvals/images/board.png', 'docs/i18n/de/images/tafel.png']) {
    if (!files.includes(`src/assets/docs/${img}`)) fail(`the image ${img} was not copied`);
  }
  // A link kept as the English sample README wrote it still resolves, with a warning naming the fix.
  expectLink('src/content/docs/de/docs/sample.md', '![Alt](../../../../assets/docs/sample/expense-approvals/images/board.png)');
  if (!manifest.warnings.some((w) => w.includes('docs/i18n/de/sample.md links images/board.png') && w.includes('../../../sample/expense-approvals/images/board.png'))) {
    fail(`no warning for the link written from the English folder: ${JSON.stringify(manifest.warnings)}`);
  }
  // README.md in a locale folder is the folder note, not a page.
  for (const f of files) {
    if (/FOLDERNOTE|Ordnernotiz/.test(readFileSync(join(out, f), 'utf8'))) fail(`a generated file carries the folder note: ${f}`);
    if (/\/readme\.md$/i.test(f)) fail(`a generated file is named for a README: ${f}`);
  }

  // A listed page that is missing stops the build.
  rmSync(join(repo, 'docs/setup.md'));
  let threw = null;
  try {
    generate({ repo, out: join(tmp, 'out-missing') });
  } catch (e) {
    threw = e;
  }
  if (!threw) fail('the generator did not stop when docs/setup.md, a listed page, was missing');
  else if (!/docs\/setup\.md/.test(threw.message) || !/listed as a public page but missing/.test(threw.message)) {
    fail(`the error is not the missing listed page check for docs/setup.md: ${threw.message}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(`docs-publication: ${files.length} generated files checked, ${failures} failure(s)`);
if (failures) process.exit(1);
