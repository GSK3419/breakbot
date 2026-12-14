# BreakBot implementation plan and capacity reforecast

**Proposed · BB-02-007 · 14 December 2026.** Continue independent Plan work conditionally. **Stage 03 is NO-GO now** because UR-05 remains open. Delivery on **27 December** is conditional on timely lab access, successful authorized feasibility, approved release scope and confirmed capacity. This plan preserves all Musts, the 18-case minimum and lifecycle gates. [Roadmap](ROADMAP.md) · [Release strategy](RELEASE_STRATEGY.md)

## Completed work and remaining Plan gates

| Work | Disposition as of 14 December |
| --- | --- |
| Understand closure and feasibility spike | Closed with warnings. The historical direct CDP spike demonstrated controlled observations and paired execution on three fixtures. It supplied no production, full benchmark, security or release proof. |
| BB-02-001 and BB-02-002 | Baseline verified and Plan activated. Architecture alternatives evaluated. The operator approved a modular supervised CLI, strict TypeScript on supported Node.js LTS, deterministic templates and versioned filesystem exports. Playwright, BugLab topology and Windows release validation remain conditional. |
| BB-02-003, 003A, 003C, 003D and 003E | Security and regression proposals drafted and blockers investigated. Windows guest unavailable for the proposed experiment. Native Linux is the proposed primary candidate. WSL2 on this laptop is NO-GO on the schedule. Git recovery and Master Discovery brief are complete. These investigations are historical effort. |
| BB-02-003B | Unauthorized and unstarted. No suitably verified environment or containment result. |
| BB-02-004, 005 and 006 | Data/CLI, benchmark/scoring and test/traceability drafts completed. BB-02-006 accepted with warnings. Acceptance of task work leaves consequential proposals pending. All 76 requirements and A01–A10 have planned checks across 60 shared families. No product tests ran. |
| BB-02-007 and BB-02-008 | Reforecast and release planning prepared for review. BB-02-008 audit, approval reconciliation, Plan PR, review, merge authorization and handoff remain. Prepare the audit independently while gates are open. Close Plan only with the required evidence and explicit approvals. |
| Stages 03–08 | Unstarted. Production source, tests, full benchmark results, independent containment evidence, clean install, runnable package and final submission evidence remain future work. |

Before BB-02-008, reconcile availability, environment and experiment decision, the pending contract and regression/scoring decisions, release direction, and official requirements. Record each disposition or open gate and its owner. Carry unresolved metadata as Unknown. [Understand handoff](handoffs/01-understand.md) · [Operator dispositions](DECISION_LOG.md#bb-02-003-operator-dispositions) · [Security escalation](handoffs/02-plan-security-blocker-escalation.md) · [Traceability](REQUIREMENTS_TRACEABILITY.md)

## Capacity and workload basis

**15–26 December inclusive gives 12 full candidate working days.** Availability remaining on 14 December is **Unknown**, with zero hours included in this calculation. Protect 27 December for submission. The historical operator assumptions of no nonworking days, 10 available hours/day, 85% productive utilization and 14 protected hours give an upper planning scenario. Current availability and actual productivity are unconfirmed. The 14 hours are held back in every scenario. Confirm working days, hours and review availability with the operator before approving UR-01.

| Hours/day | Days | Gross hours | Productive at 85% | Protected | Usable hours |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 12 | 72 | 61.2 | 14 | 47.2 |
| 8 | 12 | 96 | 81.6 | 14 | 67.6 |
| 10 | 12 | 120 | 102 | 14 | 88 |

These are planning hours. A lost full day at 10 hours reduces productive capacity by 8.5 hours if no independent work fills it. External approval, access and queue waits occupy calendar time and yield no active capacity by themselves. Track actual active operator and assistant-supervised work separately from background automation and waiting. The inherited **99.9 usable hours** included a different earlier window and is superseded for this reforecast, subject to confirmation. [Prior assumptions](SECURITY_DESIGN.md#capacity-and-remaining-gates)

### Remaining work excluding scenario-specific lab and boundary costs

All bands are judgments in **active engineering hours**. Expected assumes usable approved tools and coherent outputs. Difficult allows integration failure or revalidation. Each stage includes its local validation, evidence, PR preparation and active review/handoff effort. Waiting for approvals is tracked separately. Infrastructure and security are attached in the scenario ledger below. Shipping preparation happens by 26 December. Only submission work occurs on the protected 27th.

| Package | Expected h | Difficult h | Included once |
| --- | ---: | ---: | --- |
| Remaining Plan | 4–5 | 6–8 | BB-02-008 audit, operator decision reconciliation and security feasibility evidence review, Plan PR preparation and review, closure and transition. Experiment execution is separate. |
| Build common M01/M03–M06 | 18–24 | 28–37 | Approved dependency and CLI/contract foundation, browser adapter, discovery/reproduction, evidence, reports, artifacts, generation, supervised verification, all three categories, BugLab and evaluator, and implementation test authoring. M02 is scenario-specific. |
| Test | 8–11 | 13–17 | Run unit, contract, integration, verticals and independent scope acceptance after implementation, N01–N08, full benchmark and first holdout, focused Codex comparison, analysis and limited test-stage fixes/reruns. Includes the comparison's historical 3–5 h allowance. |
| Review | 3–4 | 5–7 | Code, architecture, security, traceability and evidence review. Review-found corrections and scoped revalidation. |
| Document | 3–4 | 4–6 | Setup, use, architecture, limitations and measured results. Redacted evidence pack, metadata reconciliation and final documentation handoff. |
| Ship base | 3–4 | 5–7 | Candidate clean install, normal supported validation, package and public repository verification, and preparation of submission docs. A new platform delta is separate. |
| Automate | 2–3 | 3–4 | Versioned validation commands, applicable approved CI, verification and automation docs/evidence. Preserve the stage even if automation remains deliberately limited. |
| **Common total** | **41–55** | **64–86** | Completed Understand and BB-02-001–007 work excluded. |

**Reconciliation.** The historical 55/88-hour estimates included 3/4 hours of Understand closure, 4/6 hours for the whole Plan stage and 4/7 hours of enforcement by the later split. The prior **60–70 / 89–99** sensitivity removed Understand closure and replaced enforcement with **8–16** plus a single **4–6** hour feasibility run, leaving Plan consumption unadjusted and lab staging out. This reforecast starts from remaining deliverables instead. It replaces the entire previous Plan allowance with current audit/review/closure work, splits test authoring from execution and rework, prices release packaging and submission preparation once, and puts lab and implementation boundary allowances only in scenario add-ons. A second full port, an unapproved platform or a required live URL is outside the priced scenarios and triggers a new viability decision. [Original estimate](research/VIABILITY_ASSESSMENT.md#bottom-up-estimates) · [Later allocation](TECH_STACK.md#preliminary-workload) · [Prior sensitivity](SECURITY_DESIGN.md#capacity-and-remaining-gates)

The primary test schedule assumes up to 72 repeated executions. The existing **5.4–20 minute** estimate covers warmed serial attempts plus setup, excluding comparison, security cases and diagnostics. Treat it as an unattended-duration sensitivity, not measured performance or an additional active-hour block. Budget browser downloads, CI and reviews as separate elapsed intervals. No evidence sets a bounded external approval or environment lead time, so the dates require explicit slots. [Test runtime assumptions](TEST_STRATEGY.md#repeat-execution-and-effort)

## Environment scenarios and capacity margins

Margins below are **88 usable hours minus effort**, with the smaller margin shown first. All work assumes preserved approval gates. Scenarios A/B price one feasible lab run and one product boundary. Release deltas assume a single approved release profile compatible with the demonstrated boundary or a limited compatibility adjustment. A separate native Windows enforcement port remains unsized. A Linux lab pass cannot validate native Windows. [Lab options](handoffs/02-plan-security-blocker-escalation.md#options-for-master-discovery)

| Scenario | Expected add-ons and total h | Difficult add-ons and total h | Expected / difficult margin h | Dependencies, confidence and action |
| --- | --- | --- | --- | --- |
| **A · Existing prepared native Linux** | Staging 1–3, experiment 3–5, M02 6–9, release delta 0–2. **51–74** total. | Staging 2–3, experiment 4–5, M02 10–12, delta 2–4. **82–110** total. | **+14 to +37 / −22 to +6** | Confirm access, privileges, isolation, valid restoration and explicit experiment approval. Need acceptable ordinary-site setup, UR-05 disposition and approved release path. Preferred when available. Expected scenario credible at 10 h/day with prompt gates. Difficult scenario fragile. At 8 h/day expected margin is **−6.4 to +16.6**. |
| **B · Disposable remote Linux lab** | Selection, access, safe staging and disposal 2–5, experiment 3–5, M02 8–12, release delta 1–3. **55–80** total. | Setup/cleanup 4–7, experiment 4–6, M02 12–16, delta 3–6. **87–121** total. | **+8 to +33 / −33 to +1** | Explicit operator access and cost approval, no assumed provider, verify kernel/network controls, synthetic inputs, logs and disposal. Confirm the ordinary local workflow elsewhere if needed. Low confidence until resources and access dates are known. At 8 h/day expected margin is **−12.4 to +12.6**. |
| **C · No timely lab** | **2–3 h** bounded Plan audit preparation and decision review within the common Plan allowance. Full delivery **unbounded while blocked**. | **3–4 h** bounded Plan-only preparation. Full delivery **unbounded while blocked**. | Plan-only **+85 to +86 / +84 to +85** against 88. Full delivery margin unavailable until recovery. | Keep Stage 03 blocked and escalate by end 15 December if no confirmed lab and approval path. Two fully unusable days at 10 h/day would leave **71** usable h. If A then became viable with its original budget, indicative margins are **−3 to +20 / −39 to −11**. Deduct only genuinely lost capacity when independent Plan work progresses. |
| **D · First experiment fails** | A recovery path with one failed 3–5 h trial and 2–3 h time-boxed triage adds **5–8** to A. **56–82** conditional total. | Failed trial 4–5 and triage 3–4 add **7–9**. **89–119** conditional total. | **+6 to +32 / −31 to −1** | Separate invalid setup or insufficient evidence from a demonstrated control failure. Stop on unsafe traffic or uncontrolled descendants. Preserve the failure. Recheck only with a bounded isolated cause, revised controls, remaining capacity, and separate approval. If no credible fix survives the triage allowance, stop and escalate for architecture or schedule review. Totals assume one successful recovery on the same lab. Reprovisioning, platform changes or indefinite repeated runs are unsized. |

At **6 h/day**, usable capacity is below even A's expected 51-hour floor. At **8**, A and B expected bands straddle capacity and tighter dates would be required. At **10**, both expected bands fit in active hours before unmeasured external waits, but difficult tails exceed capacity. The protected contingency does not enter any margin. **Conditional GO for independent Plan work, NO-GO for Build now, CONDITIONAL GO for overall delivery under prompt A or B at confirmed capacity, and NO-GO for asserting release eligibility today.** The target loses credibility if the lab decision, first slice, or reviewed runnable candidate misses its checkpoint. [Release gates](RELEASE_STRATEGY.md)

## Critical path and dated checkpoints

Hard path is **lab availability and explicit authorization → separately authorized experiment → UR-05 disposition → Plan approval and merge → Stage 03 authorization → implemented independent boundary → L01 vertical slice → remaining categories, minimum BugLab and complete Musts → Test and Review → Documentation → clean-install Ship → Automate → submission**. UR-03 approval precedes implementation of verification behavior. UR-04 approval precedes protocol freeze and final evaluation. UR-02 can be pursued alongside Plan work and must precede final release strategy approval. Audit preparation, approval package drafting, metadata reconciliation, official instructions and conditional packaging plans can advance while waiting. Do not treat absence of evidence as an approved gate or a wait as engineering work.

Under A at the 10-hour/day scenario, Plan plus lab staging and experiment use **8–13 h** expected. M01, M02 and M03 together use **12–17 h** expected. If evidence and approvals clear by end **16 December**, the **17–18 December** production window supplies **17 productive hours** and can reach the working L01/L01-C slice. The latest responsible end-of-day threshold is **19 December**. Expected A post-slice upper work is **44 h** (M04–M06 16, Test 11, Review 4, Document 4, Ship 4, release delta 2, Automate 3). After 19 December, seven full days give 59.5 productive hours and **45.5 h** after keeping the full reserve. After 20 December, six days leave **37 h**, short of 44. This assumes no other delayed work, stage approvals and actual capacity. At 8 h/day the same bound needs nine days and implies end 17 December. At 6 h/day it needs 12 days and implies end 14 December, outside this Plan-to-Build sequence. A missed 18 December target prompts immediate reforecast. A miss at the 19 December threshold calls for Master Discovery schedule/viability review. Optional work stays frozen.

| Date in December | Proposed milestone or stage | Gate and explicit handling of waiting |
| --- | --- | --- |
| **15** | Remaining Plan on `stage/02-plan` | Confirm availability, lab owner/rights, experiment authorization path and review slots. Seek authoritative eligibility/deadline instructions. Escalate by end of day if no defensible lab or decision path is confirmed. Progress BB-02-008 audit preparation only when authorized. |
| **15–16** | Plan evidence and approval package | Under A, authorized experiment and UR-05 review, UR-03 decision, preliminary UR-04 disposition, and operator-approved Plan PR, review, merge and handoff. Reserve distinct work windows for execution, review and approval. Missed approval shifts dates and preserves the Build block. |
| **17–18**, latest slice **19** | Stage 03 Build, M01–M03 | Only after explicit activation. Prove implemented scope and first full L01 pair. The working slice target is 18 December. Reforecast immediately after a miss. |
| **19–21** | Build M04–M06 and closure | Three categories, minimum fixtures/evaluator and remaining core acceptance evidence. Reserve time for stage PR review and explicit merge before Test. No runtime evidence is assumed. |
| **22–23** | Stage 04 Test | Freeze protocol/UR-04 first. Run authorized validation, full benchmark, first holdout, negatives and focused comparison. Review measured outcomes and approval before stage transition. |
| **24** | Stage 05 Review | Independent evidence and architecture review, scoped fixes and revalidation. Reserve explicit decision window for release-profile eligibility and review approval. Verify official instructions earlier if possible. |
| **24–25** | Stage 06 Document | Begin only after Review closes. Verified documentation, limitations, evidence and model metadata pack. Approve handoff before Ship. |
| **25–26** | Stage 07 Ship | Begin after Document closes. Clean install, runnable package, repository check and submission preparation under approved rules. Separate Ship review and approval. |
| **26**, after Ship | Stage 08 Automate | Validate the minimal approved commands or CI and retain final stage evidence. Allow a separate approval window. If logistics or package review cannot fit, escalate rather than absorbing development on the 27th. |
| **27** | Final submission | Protected for final verified checks and authorized submission only. Expected official 28 December remains unverified. |

These are conditional staged windows. Each future official stage uses the dedicated chat, Codex session and named Git branch in the roadmap from approved `main`. Every stage has stage-specific deliverables, validation, Codex evidence, a separately authorized PR, explicit review/merge authorization and dated handoff. The seven work-package ranges include active review effort. Book asynchronous review slots separately. [Governance and branches](ROADMAP.md)

## Build milestones and requirement delivery paths

All paths are Proposed and subject to approved Stage 03 entry. M01/M03–M06 form the common Build estimate. M02 uses the selected scenario's implementation allowance. Each row gives primary delivery ownership. Further acceptance and retesting follow in Test and Ship. [Exact acceptance and validation owners](REQUIREMENTS_TRACEABILITY.md)

| Path and requirement IDs | Dependencies, work and proposed test families | Required evidence, gate and failure response | Expected / difficult active h |
| --- | --- | --- | ---: |
| M01 · Approved foundation · FR18, FR43, NFR14, NFR17 | Approved Stage 03 and contracts. Scaffold CLI and versioned records, pin supported dependencies and review licensing before adoption. UT01/UT02, CT01, CLI06, DOC01, REL03. | Version inventory, dependency approval, safe errors and checks for entry skeleton. Stop dependency adoption on unresolved licensing or compatibility. A05/A08/A10. | 2–3 / 3–4 |
| M02 · Security execution · FR01, FR02, FR05, FR06, NFR01–NFR04 | Approved enforcement, supported browser/profile and lab evidence. Implement independent scope, context isolation, supervision, cancellation and resource handling. IT01/IT02/IT08 and applicable S01–S09/S11. | Actual allowed receipts, auditable denials, zero unauthorized receipts and process/limit observations in the implemented profile. Stop dependent execution for leakage or missing independent proof. A01/A02/A04/A07. | A 6–9 / 10–12. B 8–12 / 12–16. |
| M03 · L01/L01-C vertical slice · FR03, FR04, FR07, FR09, FR12, FR13, FR15–FR17, FR19, FR20, FR22–FR26, FR28–FR37, FR41, FR42, FR44, FR45, NFR05, NFR06, NFR09, NFR12 | M01/M02 and approved pair semantics. Integrate browser adapter, bounded discovery, fresh reproduction, reports/evidence, persistence, deterministic generation, and supervised unchanged bytes. IT03/IT06/IT07/IT09, CT02/CT03, CLI01–CLI05 and E2E01. | Traceable intended HTTP 404 failure, healthy corrected behavior, authorized scope, correct pair, actual checksums and complete export. A02–A08. Missed target triggers reforecast. | 4–5 / 6–8 |
| M04 · Image and initialization · FR10, FR11, FR14 | M03 and approved readiness. Extend the pipeline to I01/I01-C and J01/J01-C. IT04/IT05 and E2E02/E2E03. | Definitive image and exception evidence, corrected decode/health, and actual inconclusive outcomes. All three detector paths pass their required checks. A03–A07. Investigate stalls without adding categories. | 4–6 / 7–9 |
| M05 · Minimum BugLab · FR48–FR50, NFR15, BL01–BL05, BL07, BL08 | M04, evaluator separation and approved scoring before freeze. Build 18 cases and 12 corrected variants, manifest and scoring. BEN01–BEN04/BEN06, UT07/UT08 and S11. | Versioned preflight, clean and corrected observations, authorized topology, evaluator-only manifest and reproducible scoring. A09/A10. Reserve first official holdout for Test. Correct and version invalid setup. | 4–5 / 6–8 |
| M06 · Mandatory hardening · FR38–FR40, NFR07, NFR08, NFR13, BL06 | M03–M05. Complete core suite, negative support and recovery. UT05/UT06, IT07/IT08, CT03, N01–N08 and BEN06. | Actual failure reasons, incomplete/conflicting outcomes, coverage and limitations. A05/A07/A09/A10 candidate evidence covers core Musts. Incorrect Verified blocks readiness. | 4–5 / 6–8 |
| Ship · Runnable release · NFR10, NFR11, NFR16 | Test, Review, Document and approved profile. REL01/REL02/REL04 and DOC01 verify clean ordinary use and no paid runtime AI. | A08/A10 ordinary authorized workflow, runnable package, clean install and eligibility decision. Hold release if unverified. | 3–4 / 5–7 already counted in Ship |
| Optional/conditional · FR08, FR21, FR27, FR46, FR47, NFR18 | Preserve priorities and planned checks. Hold expanded configuration, screenshots, optional guidance and UI/presentation work outside allocation. | Core limits, status and reports remain mandatory. Optional work needs explicit approval. | 0 / 0 |

All 76 IDs have one primary proposed path, with all 69 Musts scheduled conditionally. Test and Release rerun and verify applicable evidence. Dependency gates prevent empirical claims until cleared.

## Codex and evidence strategy

Local repository analysis, AGENTS.md review, file edits, scoped terminal/Git operations, Node checks and evidence recording are confirmed in this session. PR review access, production/browser tools, hosted CI permissions, project-specific reusable skills and automation remain candidates requiring verification and approval. Use one implementation workstream on the stage branch. Only independent review or documentation tasks warrant parallel work, and only with separate authorization and no overlapping edits. This plan schedules no automation or external action.

| Milestone | Codex task size and checkable output |
| --- | --- |
| M01 | 45–90 minute contract, toolchain or CLI slices. Review dependency approvals and run actual local checks on the declared version. |
| M02 | 45–90 minute focused implementation or evidence-review tasks after approval. Require independently observed authorized and denied outcomes plus supervision evidence. |
| M03 | 60–120 minute slices with working link discovery, report or pair joins. Confirm the full pair and actual source bytes before marking the slice complete. |
| M04 | One 60–120 minute task per category. Focus on observable health and intended signatures. Review actual controlled evidence. |
| M05 | 45–90 minute inventory, preflight or scoring slices. Keep evaluator artifacts and holdout answers out of detector context. |
| M06 | 45–90 minute debugging or negative-coverage tasks. Retain first failures, narrow corrections and test evidence mapped to the affected Musts. |

Use lower supported reasoning effort for routine documentation, Medium for ordinary implementation, and High or equivalent for security, difficult debugging, verification logic and consequential reviews. Historical operator-confirmed pairs include **GPT-6.2 sol medium / Medium** and **GPT-6 luna / High**. Current availability in the operator's picker or future lab is unverified. Select only a model/effort pair the operator verifies they can use. There is no confirmed lower-effort pairing in the project record. Record actual choices separately from recommendations. [Model usage and reconciliation](RELEASE_STRATEGY.md#model-and-evidence-reconciliation)

## Delivery risk review

These qualitative scheduling risks supplement the historical register. A latest action date is a decision checkpoint, with no authorization implied. [Historical risks](research/RISK_REGISTER.md)

| Risk · probability / impact | Trigger | Mitigation and contingency | Owner · latest action in December |
| --- | --- | --- | --- |
| No suitable lab · high / critical | No verified access, privileges or authorization path. | Seek prepared Linux first, consider approved remote lab, then escalate viability with Build blocked. | Master Discovery · 15 |
| Feasibility fails · medium / critical | Unauthorized receipt, uncontrolled descendants or unusable proof. | Stop and preserve evidence, classify failure, time-box triage, and escalate if a safe retest is not credible. | Security reviewer/operator · immediately, planned review 16 |
| Release-platform incompatibility · high / high | Lab profile cannot reproduce approved user setup. | Review ordinary use early, quantify port or platform delta, and seek explicit choice. | Operator/release owner · preliminary 16, final before Ship |
| Eligibility unknown · high / critical | No official deadline, format or eligibility ruling. | Request authoritative instructions, withhold compliance claims and reforecast if requirements change. | Master Discovery · request 15, decision by 24 at latest |
| Capacity shortfall · high / high | Confirmed time misses selected bands or drift erodes slack. | Reforecast actual work. Preserve reserve and all Musts. | Operator · 15 and every missed gate |
| Vertical slice delayed · medium / high | L01/L01-C evidence incomplete at target. | Diagnose and reforecast after 18. Escalate if unresolved by 19. | Build lead/operator · 18–19 |
| Browser integration · medium / high | Browser signal or isolation fails the supported profile. | Compare frozen inputs and pinned versions, then seek approval for boundary-compatible changes. | Build lead · 17–18 |
| Incorrect verification · medium / critical | Unsupported Verified, mismatched bytes or missing readiness. | Stop claim, audit related outputs, fix and rerun negative checks. Hold release on gate failure. | Test lead/reviewer · immediately, before Test closes |
| Benchmark incomplete · medium / high | Eligible cases, corrected variants or negative checks missing. | Preflight, retain incomplete or invalid records and denominators, and reforecast. | Evaluator · 21 setup, 23 decision |
| Holdout contaminated · medium / high | Ground truth exposed or first output overwritten. | Preserve original, segregate contaminated result and disclose approved reruns. | Evaluator/reviewer · before 22 freeze |
| Model metadata missing · high / medium | Actual settings lack provenance. | Confirm from attributable evidence or retain explicit Unknown. | Operator/Document owner · 24–25 |
| Clean-install failure · medium / high | Supported setup cannot run ordinary workflow. | Reproduce with candidate package, fix and rerun clean. Hold release if unresolved. | Release owner · 25–26 |
| Late submission · high / high | Package, eligibility or lifecycle evidence missing. | Escalate by 26. Protect 27 for already verified submission work and disclose blockers. | Operator · 26 |

Keep the optional UI, expanded 30-case benchmark, new categories, nonessential polish, additional platforms and hosted infrastructure outside implementation allocation. Optional diagnostic views, history and experimental adapters may also be deferred. Changes to mandatory scope, dates or security gates require Master Discovery review and explicit operator approval.
