# AGENTS.md

Read this when you open the carrydown repository.

## What this repository is

- Two Agent Skills: `carrydown-ground-truth` and `carrydown-plan-to-github`. Two skills you install, one skill is generated for your engineers: the last step of `carrydown-plan-to-github` generates it for each project. The first skill covers initial planning and updates to an existing project. The second publishes.
- The Python scripts and Markdown templates the skills run, each skill carrying its own copy.
- A fictional sample, `sample/expense-approvals/`, with its worked output.
- The website, carriedcontext.dev, in `website/`. Its documentation pages are built from the Markdown in this repository.

It carries a ground-truth document down into a plan, specifications, GitHub issues, a project board and the engineers' skill. When the project changes, it compares the change with the reviewed sources and the current work, and carries the approved update down again.

## Product intent

carrydown extends isolated specifications with three connected capabilities:

- **Project decisions stay connected across work items.** The plan and specifications use agreed sources. Dependencies, shared interfaces and acceptance criteria are reviewed together for gaps and conflicts.
- **Decisions and sources reach each coding agent.** The generated project skill checks approved inputs and directs the agent to read the specification, cited source excerpts and project conventions before planning code.
- **The handoff stays aligned through reviewed changes.** Updates assess potentially affected work, preserve engineer corrections that still fit and return conflicts to the plan owner. The owner decides what changes and approves publication.

## What it is not

It does not write application code. Planning decisions (owners, dates, scope, order) stay with the plan owner. The skills draft, check and populate. A person decides.

## Where things live

| Path | What is there |
| --- | --- |
| `skills/<name>/SKILL.md` | The skill. `scripts/` and `templates/` sit beside it, plus `references/`. |
| `scripts/`, `templates/` | The canonical copies of everything the skills carry. Edit these. |
| `scripts/reconcile.py`, `scripts/reconcile_core.py` | The local update workflow for the agent, and its pure comparison helpers. No network, no token, no model call. |
| `scripts/decision_overlay.py` | The validator for permitted decision notes. The engineers' check and the independent verifier share it. |
| `scripts/workspace.py` | The private workspace. `workspace.py checkpoint` records and reads back a reviewed source checkpoint. |
| `sample/expense-approvals/` | The sample: ground truth, plan, specifications, engineers' skill. |
| `verifier/` | The independent release verifier, its rulesets and the enrollment schema, for the organization's private path. |
| `docs/` | The user documentation. The pages listed in `PUBLIC_PAGES` in `website/scripts/build-docs.mjs` are published on the website. `sample-run.md`, `recording-storyboard.md` and `repository-metadata.md` are internal records, not current instructions. |
| `docs/i18n/<locale>/` | Translations of the published pages in six locales: de, es, fr, ja, pt-BR and zh-CN. The English page is the reference. |
| `website/` | The Astro and Starlight site. Its strings are in `website/src/i18n/`, one file per locale. |
| `.github/` | Issue forms, pull request template, workflows. |
| `tests/acceptance/` | The runner and its tests for the acceptance run on real GitHub. The owner runs it once against a throwaway organization. |

## Rules for working here

- Never print, log or commit a token. Do not put one in a URL or a command line.
- Every script that writes to GitHub is a dry run unless you pass `--apply`. The scaffold and the skill generator write local files in the project only with `--apply`; the renderer writes them unless you pass `--dry-run`. Run the dry run, read it, then apply.
- Ask the user before anything touches GitHub. Never delete issues, labels, projects or repositories.
- Prose style: US English spelling, sentence-case headings, short sentences, no em or en dashes, spell out acronyms on first use.
- No AI vendor names outside the agent install lists. One retired word for this product, the three-letter "k" noun for a set of tools, is banned. Say "the carrydown skills", "the two skills" or "the repository". `lint_prose.py` rejects it.
- No copyright lines, use an attribution line. The one exception is the website footer, which carries © 2026-present Will Scott, PhD.
- After you change a file in `scripts/` or `templates/`, refresh the skill copies: `python3 scripts/sync_skill_assets.py --apply`. Check with `--check`.
- Commits carry a real human author and an imperative message. No generated-by lines and no co-author trailers.
- Keep the two-skill boundary. Do not add a third skill. Only `carrydown-plan-to-github` carries the GitHub client, the token reader and the release publication code. The reconciliation scripts stay local, and `carrydown-ground-truth` must not import a publishing module.
- Source checkpoints stay in the private workspace. Never place a full rendering in a release snapshot or an upload input, and never push the workspace history.
- The stronger specification check and the decision overlay validator land together. Change the engineers' check and the independent verifier in the same pull request.
- Do not name the reconciliation scripts, a proposal identifier or a digest in owner-facing text. The owner says what changed. The agent runs the scripts.
- Do not rename scripts, skills or folders without an issue.

## Docs and the website

- `README.md`, the published `docs/*.md` pages and `sample/expense-approvals/README.md` are the website's documentation. A merge to `main` that changes them deploys the site. Edit the Markdown, never the generated pages.
- A new page in `docs/` is not published until you add it to `PUBLIC_PAGES`.
- When you change a published English page, change its six translations in `docs/i18n/<locale>/` in the same pull request. Write a translation's links from its own folder.
- The site strings in `website/src/i18n/` have seven files with the shape of `en.ts`. Change every locale together. `npx astro check` flags a missing key.
- If you rename a heading, fix every link to it, the FAQ in each locale included. The site tests fail on a link to a missing heading.
- `lint_prose.py` does not read the `.ts`, `.astro` or `.mjs` files in `website/`. Apply the prose rules there yourself. In `docs/i18n/` it skips only the US spelling rule.

## How to verify a change

```bash
python3 scripts/selftest.py        # every step must pass, no token, on Python 3.9 or later
python3 scripts/lint_prose.py      # must report 0 findings
python3 scripts/check_specs.py --root sample/expense-approvals --report
python3 -m unittest discover -s tests -v
python3 scripts/sync_skill_assets.py --check
```

The self test runs every script's `--help` and dry run on the sample. If you change a script, run the dry run on the sample again and read the output.

If you change the website or a page it is built from, also run `npm run build` and then `npm test` in `website/`. Run `npm ci` and `npx playwright install chromium` once first. The pull request check also runs `npx astro check`. `website/README.md` describes each test and the optional `npm run test:equal-access`.

A pull request runs the prose lint, and for a change outside `website/` the self test on Ubuntu 24.04 with Python 3.9 and on Windows with the current Python, the two acceptance scenario runs and the six negative tests in one job. A change to a page the website is built from (`website/`, `docs/`, the README, the sample's README and images) runs the website build and tests without deploying. A push to `main` that changes those pages deploys the site. The full self test matrix, macOS included, runs on every push to `main` and nightly, so a pass on a pull request is not the last word.

## Using the skills from a user's project

Follow the README's "Start here" link to the setup guide and install both skills there. The README's "What to tell your agent, and when" section has tables with the same phrases. The plan owner has three actions:

1. "Set up a project plan from these documents." (`carrydown-ground-truth`) The plan owner then reviews the plan and the specifications with the agent and edits them until they are right.
2. "Put the plan on GitHub." (`carrydown-plan-to-github`) Its last step generates the engineers' skill. "Generate the engineers' skill." runs that step on its own.
3. "This changed: [describe the change or provide revised documents]." (`carrydown-ground-truth`) The agent reviews the existing project, preserves engineer corrections and shows proposed updates for approval. "Resume the project update." continues an unfinished one. The approved update then goes through `carrydown-plan-to-github`.

The engineers have two actions, both through the generated skill: "Work on WI-03." starts a work item, and "This specification seems wrong because [explanation]." raises a specification problem as a drafted `Rule clarification request`. The skill holds no posting credential. It posts only when the engineer explicitly permits it and an authorized tool is available.

Roles: the plan owner, an engineering manager or a product manager, runs both skills and reviews what they produce. The engineers install the generated skill once and start a work item by naming it, for example "Work on [work item ID]". The stakeholders, the people accountable for the outcome, watch each milestone demonstration and decide pass or fail. They run nothing.

If a skill is not picked up, name it first: "Use the carrydown-ground-truth skill." For an update, "Use carrydown-ground-truth to update this existing project." When a person asks where to start, point them to the README. Its "Start here" section leads to the installation guide and the plan owner guide. The plan owner guide's "What the agent asks you" section shows the interview questions and what to answer.

## Pull requests

- Use the pull request template. Say which script or skill changed.
- Update the docs in the same pull request as the code.
- If a script changed, re-run the sample dry runs and paste the checker summary line.
- Keep the change small. Open an issue first for anything larger than a fix.
- Add a `CHANGELOG.md` entry under the next version when behavior changes.
- See `CONTRIBUTING.md` for the full process.

## Read next

Read these when your change touches their subject. Do not copy their content here.

- `CONTRIBUTING.md`: the layout, every script's purpose, the checks and the style rules in full.
- `docs/method.md`: the method and its vocabulary, the words the skills and the docs use.
- `docs/security.md`: the token, dry runs, what goes to GitHub, the release decision and the independent verifier.
- `docs/enterprise-security.md`: what the confidentiality controls promise and what they do not. `tests/test_documentation.py` holds its wording, so change the two together.
- `docs/plan-owner-guide.md`: the plan owner's flow and glossary, the reference for owner-facing wording.
- `website/README.md`: the site build, its tests, how translations are published, and the design tokens.
