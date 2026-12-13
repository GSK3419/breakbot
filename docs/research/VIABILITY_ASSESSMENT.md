# BreakBot viability assessment and decision gate

Assessment date **13 December 2026**. The operator approved **CONDITIONAL GO** for continued preparation. The minimum planning baseline is a complete local CLI workflow with the approved 18-case BugLab fallback and all three core defect categories. Estimated effort is 55 hours against 56 planned engineering hours. The one-hour margin makes the baseline viable for planning only if capacity, schedule, and competition assumptions hold.

## Approved product baseline

BreakBot is an evidence-first website QA tool for AI-assisted solo web developers. The core flow is explicit target authorization, bounded local exploration, supported defect detection, independent reproduction, evidence-backed reporting, executable regression generation, intended-failure validation, corrected-version verification, and export of reports, tests, and evidence. The three approved categories are internal navigation to HTTP 404, broken conventional images, and uncaught page-initialization JavaScript exceptions.

The active minimum is a runnable CLI and 18-case BugLab. The lightweight web interface and 30-case benchmark are conditional enhancements. Mandatory security, evidence, and verification requirements continue to apply. The focused Codex baseline comparison remains an approved evaluation obligation. [Project brief](../PROJECT_BRIEF.md) · [Requirements](../REQUIREMENTS.md) · [Evaluation methodology](EVALUATION_METHODOLOGY.md)

## Technical viability

The retained BB-01-005A run used direct CDP with Node.js and Chrome against authorized loopback fixtures. Read-only reconciliation rehashed the saved test sources and checked the execution records. Playwright remains a documentation-based candidate alongside CDP. Plan will select the technology.

| Historical observation | Reconciled result |
| --- | --- |
| Controlled defects detected, independently reproduced, and turned into tests | 3 detected, 3 reproduced, 3 executable tests generated |
| Paired outcomes | 9 intended defective failures and 9 corrected-version passes |
| Source integrity | 18/18 primary executions matched the generated source checksum before and after execution |
| Clean controls | 3 controls, zero findings |
| Negative runs | 5 runs, zero incorrect intended-failure matches |
| Setup attempts | 2 failed development attempts preserved separately |
| Runtime | 8.315 seconds summed across the 18 primary executions, mean approximately 461.9 ms. Full evaluated runtime 15.342 seconds. |

The evidence supports controlled detection, reproduction, template generation and paired verification for the three evaluated defects. Production reliability, general website coverage, complete bounded crawling, production network isolation, production reporting, and the complete BugLab benchmark remain unevaluated. The fixture timings do not predict production performance. [Raw results](../../evidence/01-understand/task-01-005A-results.json) · [Development attempts](../../evidence/01-understand/task-01-005A.md) · [Feasibility synthesis](FEASIBILITY.md)

## Problem, market, and differentiation

Secondary research supports the underlying QA problem, especially the need for useful reproduction evidence. AI-assisted solo developers are the approved primary audience. Their selection is strategic, and independent interviews remain deferred. Customer demand and commercial viability are unestablished. [Problem validation](PROBLEM_VALIDATION.md) · [User research](USER_RESEARCH.md)

The proposed value is a consistent, measurable path from objective discovery through reproduction evidence to an executable, verified regression test. Existing tools overlap substantially. Hercules documents defect reruns, regression promotion and seeded benchmarks. Differentiation remains an opportunity to evaluate through evidence quality, verification integrity, and the focused Codex comparison. Neither uniqueness nor competitive superiority has been established. [Competitor analysis](COMPETITOR_ANALYSIS.md)

## Engineering capacity

| Operator-confirmed input or calculation | Value |
| --- | ---: |
| Working days | 14 |
| Average available engineering hours per day | 5 |
| Gross capacity (14 × 5) | 70 h |
| Protected contingency (20% × 70) | 14 h |
| Planned engineering capacity (70 − 14) | 56 h |
| Internal submission target | 27 December 2026 |

Capacity covers coordination with Codex, implementation, generated-code review, testing, debugging, Git operations, documentation, evidence collection, and release and submission preparation. The reserve covers unexpected failures, debugging, integration, and submission issues. Optional enhancements have no reserve allocation. Confirmed hours are assumed to remain available. Plan must deduct any time already spent if it was included in the allocation. Codex runtime and active operator time must be accounted for separately.

## Bottom-up estimates

The coordination estimates below are preliminary engineering judgments in hours. Plan must refine them. They do not measure productivity or guarantee durations.

| Work package | Optimistic | Expected | Difficult |
| --- | ---: | ---: | ---: |
| Understand closure | 2 | 3 | 4 |
| Architecture and planning | 3 | 4 | 6 |
| Authorized crawling and browser execution | 4 | 6 | 10 |
| Three defect detectors | 3 | 4 | 7 |
| Reproduction and evidence | 2 | 3 | 5 |
| Regression generation and verification | 4 | 6 | 10 |
| Reporting and CLI | 2 | 3 | 5 |
| BugLab 18-case fallback | 2 | 3 | 5 |
| Automated tests and evaluation | 4 | 6 | 10 |
| Focused Codex comparison | 2 | 3 | 5 |
| Review and corrections | 2 | 3 | 5 |
| Documentation | 2 | 3 | 4 |
| Ship and release | 2 | 3 | 5 |
| Automation | 1 | 2 | 3 |
| Submission preparation | 2 | 3 | 4 |
| **Total** | **37** | **55** | **88** |

The expected estimate leaves **1 hour** against planned capacity (56 − 55). The difficult scenario exceeds even gross capacity by **18 hours** (88 − 70). The reserve alone cannot absorb that scenario.

## Delivery scenarios

| Scenario | Delivery and benchmark | Estimated hours | Margin against 56 h | Disposition |
| --- | --- | ---: | ---: | --- |
| A | Runnable CLI and 18 cases | 55 | 1 h available | Approved minimum planning baseline |
| B | Runnable CLI and 30 cases | 60 | 4 h over | Conditional benchmark enhancement |
| C | Lightweight web interface and 18 cases | 63 | 7 h over | Conditional interface enhancement |
| D | Lightweight web interface and 30 cases | 68 | 12 h over | Both enhancements, highest estimated effort |

The larger benchmark adds an estimated five hours and the interface eight hours. These increments and their additive combination are unvalidated. Integration may increase effort. All three enhancement scenarios currently exceed planned capacity. Reassess against actual essential delivery progress and a justified coordination decision before committing to enhancements.

## Financial viability

The operator approved a **zero additional paid infrastructure** target. Minimum delivery assumes an existing developer computer and GitHub repository, local browser execution and BugLab, no mandatory paid runtime LLM, cloud browser infrastructure, hosted database, domain purchase, or public deployment. Existing subscriptions, hardware, electricity, internet access, and operator time are outside the target. Codex usage limits, CI allowances, and possible hosting charges remain unverified. Any paid infrastructure requires separate operator approval.

## Proposed remaining schedule

All dates below are in December 2026. Master Discovery approval is pending. This is a delivery proposal alongside the approved [roadmap](../ROADMAP.md).

| Stage or activity | Dates | Planned hours |
| --- | --- | ---: |
| Understand closure | 13 December | 3 |
| Plan | 14 December | 4 |
| Build | 15–20 December | 25 |
| Test | 21–22 December | 9 |
| Review | 23 December | 3 |
| Document | 24 December | 3 |
| Ship | 25 December | 3 |
| Automate | 26 December | 2 |
| Submission preparation | 26–27 December | 4 |
| **Total** | | **56** |

Submission preparation includes a one-hour scheduling allowance above its three-hour expected estimate. The 14-hour contingency remains separate.

- The proposal spans 15 calendar dates and assumes 14 working days. At five hours per day, one nonworking date can fit in the six-date Build window if each of the other five Build dates supplies all five hours. That leaves no Build slack within those five days. Plan must identify the actual workdays and rebalance if the operator's availability differs.
- Test needs both proposed dates at the five-hour planning rate. On 26 December, Automate uses two hours, leaving up to three for submission preparation. At least one submission hour must fall on 27 December under that allocation.
- At approximately **15:41 IST on 13 December**, about **8 hours 18 minutes** of clock time remained. The three-hour closure allocation fits that calendar window. Actual operator time remaining is unconfirmed. If more than two hours of the day's five-hour planning allowance are already consumed, the full closure allocation does not fit at that rate. Plan must reconcile remaining capacity and escalate any mismatch.

### Proposed Build allocation

| Work package | Hours |
| --- | ---: |
| Authorized crawling and browser execution | 6 |
| Three defect detectors | 4 |
| Reproduction and evidence | 3 |
| Regression generation and verification | 6 |
| Reporting and CLI | 3 |
| BugLab fallback | 3 |
| **Total** | **25** |

These are planning envelopes. Technical design, dependencies, and implementation milestones belong to Plan.

### Delivery checkpoints

| Proposed date | Gate | Required future outcome |
| --- | --- | --- |
| 14 December | Planning | Approve architecture, technology selection, security design, and implementation milestones. |
| 17 December | First vertical slice | One supported defect completes discovery, reproduction, reporting, test generation, and paired verification. |
| 20 December | Core Build | Three categories, runnable CLI, and minimum BugLab integrated. |
| 22 December | Evaluation | Assess benchmark results, negative challenges, security tests, and the focused Codex comparison. |
| 25 December | Release | Validate a runnable release and reproducible setup instructions. |
| 27 December | Submission | Verify lifecycle evidence, repository, release, and submission materials are ready under the official rules. |

All checkpoints remain proposed and unevaluated.

## Risk and contingency

The [risk register](RISK_REGISTER.md#bb-01-008-delivery-priority) maps the critical schedule, network authorization, and excessive-scope risks to existing IDs. Incorrect verification, unverified competition rules, browser integration, benchmark integrity, competitive overlap, and evidence leakage receive high delivery attention. Flaky observations retain their existing high severity.

| Trigger | Required response |
| --- | --- |
| Plan estimates exceed 56 hours | Reassess scope and schedule using the approved minimum. Protect the reserve from optional work. |
| First vertical slice misses 17 December | Freeze optional features and reassess remaining work. |
| Core workflow incomplete at the 20 December Build gate | Defer the graphical interface and larger benchmark. Reforecast core delivery. |
| Security tests show a scope violation | Prioritize correction, restrict execution further, and withhold readiness claims. |
| Any incorrect verification is observed | Correct the classification and verify the integrity gate before claiming release readiness. |
| Focused Codex comparison cannot be completed | Document the deviation and obtain coordination approval. |
| Any of the three core categories becomes infeasible | Refer any proposed reduction to Master Discovery before changing scope, eligibility, or denominators. |
| Official rules add requirements | Reallocate effort and reassess viability before committing to delivery. |

Authorization, intended-failure validation, evidence integrity, and truthful reporting are mandatory throughout. Optional work may draw on contingency only with a justified coordination decision. Use the approved [scope reduction order](../REQUIREMENTS.md#approved-scope-reduction-order).

## Competition viability

This is a readiness assessment against operator-supplied project expectations in governance and the provisional Definition of Done. The official judging rubric, deadline, eligibility, and runnable-release acceptance remain unverified. The internal target is 27 December. The roadmap records 28 December as an expected deadline. Master Discovery needs to resolve the official requirements and reconcile the schedule. [Roadmap](../ROADMAP.md) · [Provisional Definition of Done](../REQUIREMENTS.md#provisional-mvp-definition-of-done)

| Operator-supplied item | Assessment |
| --- | --- |
| Public repository | Historically observed public on GitHub during initialization. Current visibility was not rechecked for this assessment. [Initialization evidence](../../evidence/00-initialization/task-00-003.md) |
| Meaningful Git history | Established through documented local stage commits. Stage branch publication and merge await separate approval. |
| AGENTS.md | Established in the repository. |
| Production source code and automated tests | Pending. Controlled spike modules and runs exist as research evidence. |
| Codex evidence pack | In progress. Existing artifacts are indexed and submission packaging remains pending. |
| Eight lifecycle stages | Established as a roadmap. Stage 01 remains active and later stages are pending. |
| Actual model and reasoning-effort records | In progress. Confirmed settings and unknown values are tracked. |
| Runnable release or live project URL | Pending. A runnable CLI is the planning baseline. Official acceptance of that format remains unverified. |
| Setup and usage instructions | Pending for production delivery. Spike instructions cover experimental reproduction. |

These items do not establish eligibility or predict judging scores.

## Strategic alternatives

| Alternative | Tradeoff and decision |
| --- | --- |
| A · Immediate web interface and 30-case benchmark | Offers a richer demonstration and more cases, with a 68-hour estimate, more integration risk, and a 12-hour gap against planned capacity. High schedule risk. |
| B · Complete CLI workflow and 18-case benchmark | Preserves all three categories and integrity checks at the 55-hour estimate. Offers fewer benchmark cases and less interface polish. Approved minimum baseline. |
| C · Two defect categories | Could reduce technical effort and shrink evidence breadth. Reserve option requiring explicit Master Discovery approval and revised eligibility. |
| D · BugLab as the primary product | Could emphasize benchmark measurement, with weaker developer workflow value, documented overlap, and a scope change. Current evidence does not support this pivot. |
| E · Stop | Avoids additional delivery risk and forfeits the opportunity to test a workflow supported by the controlled spike. Current evidence supports continuing preparation. |

## Formal decision gate

**CONDITIONAL GO** was approved by the operator with these conditions.

1. Master Discovery approves a realistic remaining schedule.
2. Official competition requirements are verified.
3. Plan establishes an implementation strategy within available capacity.
4. Authorization and verification integrity remain mandatory.
5. Optional features depend on progress against essential delivery.
6. Actual progress is checked against approved checkpoints.

This gate supports continued preparation. Separate approvals govern stage merge, public deployment, and production work. Stage 01 remains active.

## Outstanding dependencies and limitations

Master Discovery schedule approval, official rules, remaining operator work slots, and a feasible Plan are required. Costs and capacity are estimates, browser compatibility beyond the tested host remains unevaluated, and independent customer demand and comparative advantage remain unestablished. The 18-case plan preserves required evidence and evaluation obligations. Production safety, reliability, and submission readiness remain future checks.

## BB-01-010B Master Discovery disposition

On 13 December 2026 the operator confirmed at least 10 available project hours per working day with zero planned nonworking days before submission. The conservative 14-day planning window gives 140 gross hours. The fixed 14-hour protected reserve leaves 126 estimated usable hours, yielding a 71-hour margin against 55 expected hours and a 38-hour margin against 88 difficult hours. This satisfies the delivery-capacity transition condition for planning and supersedes the historical availability assumption above. The estimates and the earlier schedule proposal remain historical. Plan will establish dated checkpoints and track actual time.

The operator reported that the workshop announcement permits a live project URL or runnable release and accepted the uncertainty for Plan transition. A runnable local CLI remains a provisional eligibility assumption. The independently unverified expected deadline remains 28 December 2026 and the internal submission target remains 27 December 2026. Confirm authoritative requirements before finalizing the release strategy. A web demonstration is conditional.

Conditional GO remains for preparation. The minimum remains the complete CLI and 18-case BugLab with all three approved categories and the mandatory authorization, evidence, and verification workflow. The 30-case benchmark and web interface remain conditional. [Closure evidence](../../evidence/01-understand/task-01-010B.md)
