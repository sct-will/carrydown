# Second-pass plan review

Review of the Expense approvals plan, 28 November 2026. This is a review only. No repair was applied: the released specifications are unchanged, and every finding below is held for the plan owner's next release.

## Review record

| Input | Reviewed version or evidence | Limit or assumption |
| --- | --- | --- |
| Ground truth and precedence | `ground-truth/architecture.md`, version 0.3, and its reviewed rendering `docs/ground-truth/architecture.md` with the section index `docs/ground-truth/architecture.index.txt`. One source, precedence 1. Every section from 1.1 to 8.2 was read. | No missing or conflicting source. The source itself conflicts in two places, recorded under scope coverage (BA-6 against section 3.5, and GOV-1.5 against section 3.5). |
| Confirmed constraints and decisions | `docs/spec/plan.yaml` (plan format 2, released view), the fictional staffing record `people.yaml` and `timeline.yaml`: start 2027-02-01, target 2027-04-23, one break from 2027-03-22 to 2027-03-26, two engineers on two tracks, one at 100 percent and one at 60 percent, one day off each. | The original owner confirmation is not available to this review. The plan and the staffing record are taken as the confirmed constraints. No input is derived. |
| Staffing context | Skills and work preferences were supplied for both engineers in the private staffing record. | None. |
| Plan and specification set | `docs/spec/README.md`, five `milestone.md` files, nine work item specifications, nine approved contexts in `docs/context/`, and the engineers' skill in `docs/dev/skills/expense-approvals-dev/`, at the commit that last changed `docs/spec/` in the carrydown repository (5d02f39). | Complete. |
| Checker and schedule reports | `check_specs.py --root sample/expense-approvals`: 15 files clean, 0 with findings. `check_specs.py --root sample/expense-approvals --report --people sample/expense-approvals/people.yaml`: load, critical path, target, fit, earliest finish and planning review, 0 findings. Run 2026-11-28. | A clean check does not prove source coverage. |
| Published artifacts and engineers' skill | `sct-will/carrydown-sample` issues 1 to 15 (the epic, five milestone sub-epics, nine work items), their parent links, and the public board, read on 2026-11-28. The engineers' skill references match `plan.yaml`. | Read only. Board values were read from the public board page. No assignee is set, which matches the empty GitHub logins in the fictional staffing record. |
| Review context | A separate pass by an agent session that did not draft the plan and had no access to the drafting conversation. | Not a fresh delegated reviewer and not independent human assurance. |

## Staffing match

| Engineer | Supplied skills | Work preferences | Proposed track and work | Match reasoning | Risk or tradeoff |
| --- | --- | --- | --- | --- | --- |
| Workflow engineer, 100 percent | Service, database and workflow design skills | Service contracts, policy enforcement | Workflow: WI-01, WI-03, WI-06, WI-07, WI-09 | The track needs service APIs, workflow rules and relational data, which the supplied skills cover. The rules item matches the stated preference for policy work. | Load is 18 of 54 days (33 percent). The spare capacity is what makes the repairs proposed for R-01 to R-03 affordable. |
| Experience engineer, 60 percent | Typed web client, accessible interfaces, notification flows | User-facing workflows, integration demonstrations | Experience: WI-02, WI-04, WI-08, WI-11 | The track needs accessible web interfaces, client integration and notifications, which the supplied skills cover. | Four of the five critical path items sit with this engineer at 60 percent. The plan names the fallback: the Workflow engineer takes the delegate screen of WI-08. |

## Scope coverage

| Source obligation or review area | Work items and acceptance evidence | Result | Evidence and reasoning or review limit |
| --- | --- | --- | --- |
| Review area 1, source coverage | All items | Partial | Every section is cited by at least one item. Three obligations have no owning item: R-01, R-02 and R-03. |
| Review area 2, constraints | `plan.yaml`, staffing record, checker load table | Covered | Dates, allocation, days off, the break and the target match the confirmed inputs. No person is over capacity in any work unit. Mode: team and target both supplied. |
| Review area 3, tracks and assignments | Staffing match above | Covered | Assignments follow the supplied skills and the component owners of section 3.2. |
| Review area 4, work items | Nine specifications | Partial | Each item is demonstrable with named tests. The server side of drafts and receipts sits in no item (R-01). |
| Review area 5, dependencies | `plan.yaml` depends lists | Partial | No missing, reversed or circular dependency between the nine items. Two producers are missing from the graph altogether: the stored drafts that WI-02 needs (R-01) and the queue event that WI-08 needs (R-02). |
| Review area 6, milestones and checkpoints | Five `milestone.md` files, eight checkpoints | Partial | Each milestone proves one capability with a joint demonstration. Milestone 1's demonstration needs a stored report and receipt that no item builds (R-01). Milestone 3's gate needs a notification that no item publishes (R-02). |
| Review area 7, schedule and risk | Checker report | Covered | The critical path WI-01, WI-02, WI-04, WI-08, WI-11 ends 2027-04-21, two days before the target. The tightest window is WI-08: about 6.7 working days needed at 60 percent, 7 available from 2027-03-09 to 2027-03-17 after the day off on 2027-03-08. The plan records the fallback. |
| Review area 8, specifications and handoff | Issues 7 to 15, sub-epics 2 to 6, board | Covered | Every issue's acceptance criteria, target date and dependencies match its specification. Parent links match the milestones. Board work unit, track, complete by and checkpoint values match `plan.yaml` for all fifteen items. |
| Review area 9, optimizations | Load table | Covered | The Workflow track has spare days in work units 1, 2 and 4, so R-01 to R-03 can be absorbed without moving the end date. No other change shows a demonstrated advantage. |
| G1, FR-1 to FR-3, BA-1, server side of drafts, line items and receipts | WI-01 (stub only), WI-02 (client only), WI-03 (submit only) | Missing | R-01. |
| FR-2 and section 3.2, receipt store with random keys, R4 | No item | Missing | R-01. WI-01 creates the `receipt` table only. |
| 6.2 item 3, version goes up on resubmit | WI-02 shows it; no server item sets it | Missing | R-01. |
| G2, FR-4, section 3.5 routing bands and rules 1, 2 and 4 | WI-03, `tests/routing.engine.test.js`, `tests/routing.states.test.js` | Covered | |
| Section 3.5 rule 3 and R2, reminder after 3 business days and escalation after 5 | WI-03 computes when they are due; WI-08 words the reminder | Partial | R-03. Nothing runs the check or tells the worker a reminder is due. |
| FR-5, FR-6, BA-2, BA-5, inbox and decisions | WI-03 (service), WI-04 (client) | Covered | |
| FR-7 and section 7.2, notification event and email | WI-08 (worker) | Partial | R-02. The worker is covered; publishing the event is owned by no item. |
| FR-8, BA-4, delegates | WI-06 (rule GOV-1.4), WI-08 (screen) | Covered | |
| G5, FR-9, BA-3, section 7.3, ledger export | WI-09 | Covered | The cost center column has no table in section 3.3; WI-09 adds it by a forward migration and records the choice. |
| FR-10, auditor reads the trail | WI-07, `tests/contract/audit.contract.test.js` | Covered | API only; an auditor screen is out of scope in WI-07. |
| NFR-1, NFR-3, NFR-5 | WI-11 load, accessibility and restore records; WI-02, WI-04, WI-08 accessibility walkthroughs | Covered | |
| NFR-2, availability 99.5 percent | WI-11 out of scope, assigned to the platform engineering team | Excluded without an owner decision | R-04. The ground truth does not name that owner. |
| NFR-4, data stays in the home region | No item | Missing | R-04. |
| G3, GOV-1.1 to GOV-1.7 | WI-06, `tests/rules.test.js`, `tests/contract/rules.contract.test.js` | Covered | GOV-1.5 conflicts with section 3.5 (a line manager is the first step on routes up to 25,000.00 but counts only to 5,000.00). WI-06 records an interpretation and asks the finance policy team to confirm it. |
| G4, GOV-2.1 to GOV-2.7 | WI-07, with log rules repeated in WI-03, WI-06, WI-08 and WI-09 | Covered | |
| DS-1.1 to DS-1.8 | WI-01 sets up all eight; every item repeats the flag, test, lint and data rules | Covered | |
| 6.2 items 1, 2, 4, 5 | WI-02, WI-03, WI-06 | Covered | |
| 6.2 item 6 and BA-6, reminder after 2 or 3 business days | WI-03, WI-08, WI-11 use 3 | Covered | The ground truth names 3 and asks the next version to settle the number. |
| Section 3.6, deployment and flag behavior | WI-01, WI-11 | Covered | |
| R1, re-route request | WI-11 runbook | Covered | Section 7.1 has no re-route path; WI-11 records the gap and names the stakeholders as its owners. |
| R3, R5 | WI-09 (format in one module), WI-01 and every checkpoint (contracts first) | Covered | |
| D1 to D4 | WI-01, WI-03, WI-04, WI-07 | Covered | |
| Pilot recruitment and finance sign-off, section 1.4 | External items WI-05 and WI-10 | Excluded with an owner decision | The ground truth assigns both to the stakeholders. |

## Findings and risk

| Review identifier and type | Affected work and source evidence | Finding and reasoning | Likelihood and impact with reasons | Confidence | Proposed repair and effects |
| --- | --- | --- | --- | --- | --- |
| R-01, gap | WI-01, WI-02, WI-03, milestone 1. FR-1, FR-2, FR-3, BA-1, section 3.2 (receipt store), 6.2 item 3, R4. | No item builds the server side of `POST /reports`, `PUT /reports/{id}`, `GET /reports/{id}` and `POST /reports/{id}/receipts`. WI-01 delivers an in-memory stub with no database logic, WI-02 creates no server code, and WI-03 creates only the submit, inbox and decision handlers. WI-02 says so itself under "Watch out for". Yet milestone 1's demonstration shows the Submitted state and the stored receipt in the database, and its criteria expect the service to refuse a large or wrongly typed receipt with E_VALIDATION. | High: the specification already names the gap, and the demonstration on 2027-02-12 cannot pass on a stub. Impact high: the first milestone, the receipt store's random keys (R4) and the version rule of 6.2 item 3 have no owner. | High | Add the stored draft, line item and receipt handlers, the receipt store and the resubmit version rule to the Workflow track in work unit 1, as a new item with a new identifier or as an agreed extension of WI-01. The Workflow engineer has 7 spare days in work unit 1. Effects: one specification and issue, a board item, WI-02's dependency, and milestone 1's item list. The end date does not move. |
| R-02, gap | WI-07, WI-08, milestone 3. FR-7, section 7.2. | Section 7.2 says the API puts one event on the queue for each state change. WI-07 puts "the notification event, the queue and the email" out of scope as WI-08's. WI-08 puts "publishing the event" out of scope as the Workflow track's and says the plan names no publisher. Each item excludes the work, so no item owns it. | Medium to high: the worker can be built and tested on fixture events, so the gap may stay hidden until the joint check. Impact medium: milestone 3's gate, "submitters are notified", fails on 2027-03-19 without it. | High | Give the publisher to the Workflow track, for example as a second `afterChange` handler beside the audit writer in WI-07, written in the same transaction. Effects: WI-07 grows by about one day (work unit 3 load for the Workflow engineer from 6 to about 7 of 10 days), WI-07 and WI-08 scope text and the joint check. |
| R-03, gap | WI-03, WI-08, WI-11. Section 3.5 rule 3, R2, section 7.2. | WI-03 computes when a reminder or an escalation is due and leaves the scheduler to be raised at a checkpoint. WI-08 sends the reminder email but says section 7.2 defines no reminder event and asks the tracks to agree how the worker learns one is due. No item runs the check, escalates an overdue step or carries the reminder to the worker. | Medium: each item's tests pass without it. Impact medium: R2's response, escalation after 5 business days, is not in place at release, and the WI-11 risk review would find it late. | Medium | Name one Workflow owner for a scheduled entry point that escalates overdue steps and signals due reminders, with a contract pull request for the signal (DS-1.4). Effects: WI-03 or a new item, WI-08's context, the contract, and WI-11's risk review row for R2. |
| R-04, gap and question | WI-11. NFR-2, NFR-4. | NFR-4, data stays in the home region, is not cited or checked by any item. NFR-2 is placed with the platform engineering team in WI-11's out of scope, but the ground truth names no owner and no owner decision is recorded. | Low: deployment likely follows company defaults. Impact medium: receipts and comments carry personal data, and the email path may cross regions. | Medium | Add one WI-11 acceptance criterion that records the region of the database, the receipt store, the queue and the email service. Record the owner's decision on who owns NFR-2. Effects: WI-11 text only. |

## Decisions, repairs and verification

| Review identifier | Owner decision and reason | Changed files or external identifiers | Verification evidence | Status and remaining risk |
| --- | --- | --- | --- | --- |
| R-01 | Not applied. The owner asked for a review only: the released specifications stay unchanged and the finding is held for the next release. | None | No file under `docs/spec/` or `docs/context/` changed. | Open, held for the next release. Milestone 1 risk remains. |
| R-02 | Not applied. Review only; held for the next release. | None | No file under `docs/spec/` or `docs/context/` changed. | Open, held for the next release. Milestone 3 risk remains. |
| R-03 | Not applied. Review only; held for the next release. | None | No file under `docs/spec/` or `docs/context/` changed. | Open, held for the next release. The R2 response remains incomplete. |
| R-04 | Not applied. Review only; held for the next release. | None | No file under `docs/spec/` or `docs/context/` changed. | Open, held for the next release. |
| All | No repair was applied, so nothing was published and no issue or board value changed. | None | `check_specs.py --root sample/expense-approvals --report` still reports 0 findings, run on 2026-11-28 after this report was written. | No repair to verify. |

## Release preview

No release was made as part of this review. The plan's existing release receipt in `docs/release/` predates this report and is unchanged.

| Question | Answer shown to the owner |
| --- | --- |
| What will be shared? | Not applicable: no release in this review. |
| With whom? | Not applicable. |
| Where? | Not applicable. |
| What remains private? | Not applicable. |
| Changes since the previous release | None. |
| Limits and open points | The four findings above wait for the owner's next release. |

## Review outcome

Four findings: one high (R-01), two medium (R-02, R-03) and one low (R-04). None was applied. All four are held for the owner's next release, so no decision is pending inside this review. Publication of a repair is not pending because none was approved. The schedule itself is feasible on the confirmed constraints, and the published issues and board match the canonical files. This agent review does not prove the plan correct.
