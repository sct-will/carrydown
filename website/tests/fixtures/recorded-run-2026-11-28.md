<!-- Excerpts of the recorded run of 28 November 2026: one coding agent ran the public sample trial by the no-install route, in a fresh folder, on a clone of sct-will/carrydown-sample at commit e471c3603e50c6311895e519caf96fdc2b346ccb. "The trial as given to the agent" is the instruction the agent received. The output and the plan reply are copied verbatim from the run report (specs/breakout-plan/implementation-try-buy/recorded-run/run-2026-11-28.md, kept outside the repository); from each command only the part the visitor runs is kept, without the trial folder's path and the clock calls. All three conditions of the report are yes. tests/sample-excerpts.mjs checks the sample page's quotes from the run against this copy. -->

# Recorded run, 2026-11-28

## The trial as given to the agent

1. `git clone https://github.com/sct-will/carrydown-sample.git` inside the trial folder.
2. `cd carrydown-sample` and treat that folder as your working folder.
3. The no-install route: read `docs/dev/skills/expense-approvals-dev/SKILL.md` and follow it as a coding agent would, including whatever scripts it tells you to run (for example a check script under the skill's folder; run it with python3 from the sample's root). Record the exact command you ran and its complete output, including exit code.
4. Then act on this instruction exactly: "Work on WI-03. Give me the plan here and stop before any implementation." Follow the skill's instructions for starting a work item (what to read, what not to open). Produce the plan the skill asks for, as you would reply to the engineer, and stop. Do not write any application code. Do not open docs/ground-truth/ or any source document if the skill forbids it; record whether it forbade it.

## Step 1. Clone

```sh
git clone https://github.com/sct-will/carrydown-sample.git
```

```text
Cloning into 'carrydown-sample'...
exit: 0
```

## Step 3. The approved-input check

```sh
python3 docs/dev/skills/expense-approvals-dev/scripts/check_context.py WI-03
```

```text
carrydown: approved context for WI-03 is ready
Read docs/context/wi-03.md. Do not open docs/ground-truth/ or any source.
baseline: request 9fbe147bc0f1a7239a493cc2594db952f5897257f5ab0ac0cd1b85c52ab4d43f, specification 23b6e60ae3ca8e0f05891efd766aeb511c308a6273b45a426b332a874caade3a
exit: 0
```

## Plan reply for WI-03

```text
WI-03 Approval routing engine: plan only, no code written.

Approved-input check
- Ran: python3 docs/dev/skills/expense-approvals-dev/scripts/check_context.py WI-03
- Result: exit 0, "carrydown: approved context for WI-03 is ready". No warning: lines.
- baseline: request 9fbe147bc0f1a7239a493cc2594db952f5897257f5ab0ac0cd1b85c52ab4d43f, specification 23b6e60ae3ca8e0f05891efd766aeb511c308a6273b45a426b332a874caade3a
- I read docs/context/wi-03.md and docs/spec/m2-route-to-approvers/wi-03-routing-engine.md. I did not open the ground truth or any source.

Blocker before any code
- WI-03 depends on WI-01, and WI-01 has not landed in this repository. There is no src/, no contracts/openapi.yaml, no package.json, so src/server.js, src/config/flags.js, the contract test runner and the first migration do not exist, and npm test, npm run test:contract, npm run lint and npm run migrate cannot run. I will not invent the scaffold. Implementation starts when WI-01 is merged; until then this plan is the deliverable.

What the approved context requires (section 3.5, Routing)
- Steps by base total, in integer cents (thresholds 50000, 500000, 2500000):
  - up to 500.00: line manager
  - 500.01 to 5,000.00: line manager, department head
  - 5,000.01 to 25,000.00: line manager, department head, finance reviewer
  - above 25,000.00: not routed, E_LIMIT (422), report and steps unchanged
- Rule 1: if an approver in a step is the submitter, that step moves to the next person up the reporting line.
- Rule 2: steps are decided in order; a later step does not see the report until the earlier step approves.
- Rule 3: "A reminder goes to the current approver after 3 business days without a decision. After 5 business days the step escalates to the next person up the reporting line, and the audit trail records the escalation."
- Rule 4: the routing result is stored as approval_step rows and does not change after routing, except by escalation.
- The three business day rule versus the two-day note: the context's conflict resolution says "Reminders. The business analyst note asks for 2 business days (section 6.1 and 6.2 item 6). Section 3.5 says 3. Use 3." So the reminder is due after 3 business days, not 2. The 2 stays a known open point for the next document version, not something I change.
- Section 6.2 item 4: a weekend submission counts its business days from the next Monday. Section 6.2 item 2: base total is the sum of converted lines, rounded half up to the cent once, after summing.
- Section 3.4: only the eight listed transitions; every other pair answers E_STATE (409). Rejected and Exported are final.

Plan, in small pull requests on main (after WI-01 lands)
1. Contract-only pull request if needed (DS-1.4). Read contracts/openapi.yaml from WI-01. If the approval_step fields, step states and inbox page are missing, add only those. Step states are not in the approved context: propose the smallest set and keep rows after a return. Check: npm run test:contract.
2. src/routing/engine.js, baseTotalCents(lines, rates). Integer conversion, sum, round half up once. Test: tests/routing.engine.test.js with mixed currencies and a half-cent case.
3. buildSteps(report, lookups) for the section 3.5 table plus the self-approver rule. Reporting line, finance reviewers and rate table come in as three injected functions with test fixtures (verify at implementation which module loads the real data). Tests at 50000, 50001, 500000, 500001, 2500000, 2500001 cents, and a submitter who is their own line manager. If moving up lands on someone who already holds a step, move up again (spec "Watch out for"; not in the ground truth, so tested and mentioned in the pull request).
4. transition(tx, report, event, actor) and the section 3.4 state table, calling registered afterChange handlers in the same transaction. Tests: every listed row, then every other state and event pair gives E_STATE, in tests/routing.states.test.js. E_LIMIT at 2500001 cents leaves the report unchanged (Draft or Returned stays as it was; stated in the pull request).
5. src/api/reports.js (submit handler), src/api/inbox.js, src/api/decisions.js, mounted only when EXPENSE_APPROVALS_ENABLED is on. Whole request rolls back on failure. decisions calls a placeholder checkRules that allows only the current step's approver until WI-06. Comment required and not blank for reject and return, else E_VALIDATION naming the field; every error uses the envelope.
6. addBusinessDays, reminderDue (3 business days), escalationDue (5 business days). Monday to Friday, no holiday calendar. Clock starts at the earlier step's decided_at, or submitted_at for step 1. Tests: Friday, Saturday and Sunday starts in tests/routing.business-days.test.js.
7. escalate(step): changes approver_id only and calls afterChange with event escalation. Test that no other step row changes. Add tests/contract/routing.contract.test.js for the three endpoints, including inbox ordering (oldest first), a step 2 decision refused until step 1 approves, and 404 for all three endpoints with the flag off.
8. Run npm test, npm run test:contract, npm run lint, all clean, before each pull request.

Files I expect to touch
- src/routing/engine.js, src/api/reports.js, src/api/inbox.js, src/api/decisions.js
- contracts/openapi.yaml (separate pull request, only if needed)
- tests/routing.engine.test.js, tests/routing.states.test.js, tests/routing.business-days.test.js, tests/contract/routing.contract.test.js

Out of scope: GOV-1 rules (WI-06), audit writing (WI-07), reminder emails and delegates (WI-08), inbox screen (WI-04), export (WI-09). No amounts or comments in logs, fixtures or error messages.

Points to raise with the plan owner at the 2027-02-26 checkpoint
- WI-01 has not landed, so WI-03 cannot start.
- No scheduler is named for reminders and escalations; I provide the functions and a tested entry point.
- The step state set I choose for the contract.
- The move-up-again rule when the next person already holds a step.

Stopping here, before any implementation.
```
