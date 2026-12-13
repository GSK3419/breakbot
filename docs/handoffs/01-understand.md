# Stage 01 Understand handoff to Plan

**Prepared locally for coordination review on 13 December 2026. Stage 01 remains active.** This handoff records the baseline for a future, separately authorized Stage 02 session. It does not grant transition approval.

## Product and approved scope

**BreakBot** is an evidence-first local website QA tool for AI-assisted solo web developers. Its secondary audiences are conventional solo developers and small development teams. The approved working problem is that developers need a practical way to discover and reproduce common website defects without disproportionate manual exploratory testing, evidence collection, and regression-test authoring effort. Audience selection reflects secondary research and delivery constraints. Interviews remain deferred, and customer demand, competitive uniqueness, and superiority are unvalidated. [Project brief](../PROJECT_BRIEF.md)

| Category | Approved behavior |
| --- | --- |
| Broken internal navigation | An eligible internal anchor leads to a confirmed HTTP 404. A correction can change the anchor destination. A reachable wrong destination is outside scope. |
| Broken conventional image | An eligible visible image has a confirmed load or decode failure. Timeout or zero intrinsic width alone is insufficient. |
| Uncaught initialization exception | An uncaught exception occurs within the defined initialization window. Corrected verification requires page availability, healthy initialization, and absence of the targeted exception. |

The core flow is explicit target authorization, bounded exploration, supported detection, independent reproduction, evidence-backed bug reporting, executable test generation, intended-failure validation, corrected-version verification, and export of reports, tests, and evidence. The complete runnable local CLI is the minimum delivery baseline and works independently of a graphical interface. The lightweight web interface is conditional. An actionable report suffices for handoff to any external coding assistant. [Requirements and delivery](../REQUIREMENTS.md)

Initial exclusions include unrestricted public scans, unauthorized targets, authentication and credential collection, state-changing interactions, payments, arbitrary form submissions, security vulnerability scanning, automatic repair, general business logic validation, subjective visual testing, and comprehensive accessibility testing.

## Requirements and integrity

[REQUIREMENTS.md](../REQUIREMENTS.md) is authoritative. It contains **50 functional, 18 non-functional, and 8 BugLab requirements**. All **69 Musts** have observable acceptance conditions mapped to planned A01–A10 checks. The remaining requirements are five Should and two Could. These are acceptance plans. The 17-item [Definition of Done](../REQUIREMENTS.md#provisional-mvp-definition-of-done) remains provisional.

Only approved local targets may be contacted. A local address alone confers no authorization. Constrain destinations, redirects, subresources, and unrelated local services. Enforce request and time budgets, isolate contexts, treat page data as untrusted, and prevent sensitive evidence leakage. Browser request interception alone is insufficient as a production security boundary. Define enforcement, threat model, and adversarial validation in Plan.

Verified status requires a valid defective execution failing for the intended defect, a valid corrected pass of the identical executable test, source-checksum integrity, retained evidence, and the applicable repeatability and environment checks. Unrelated failures, missing corrections, and inconclusive attempts remain visible and distinct. Preserve human- and machine-readable reports and executable exports. [Verification and evidence](../REQUIREMENTS.md#verification-status-semantics) · [Evaluation gates](../research/EVALUATION_METHODOLOGY.md#mandatory-integrity-gates)

## Controlled feasibility

The retained loopback spike ran on Windows 22H2 x64 with Node.js 26.13.1 and Chrome 158.0.8127.108 using direct CDP. It found and independently reproduced three defects and generated three executable tests. Records show nine intended defective failures, nine corrected passes, 18 matching source hashes, three clean controls with zero findings, and five negative runs with zero intended-failure matches. Two failed setup attempts remain separate. Primary runs totaled 8.315 s, mean 461.9 ms, and the full evaluated run took 15.342 s.

The evidence covers a small authorized fixture set and one browser. Production coverage, complete crawling, security, robustness, and competitive performance remain unvalidated. Playwright was not run in BreakBot. **CDP and Playwright remain candidates.** Architecture and technology selection remain open. [Spike source and instructions](../../experiments/01-feasibility/README.md) · [Ground truth](../../experiments/01-feasibility/GROUND_TRUTH.md) · [Results](../../evidence/01-understand/task-01-005A-results.json) · [Feasibility synthesis](../research/FEASIBILITY.md)

## Evaluation design

The minimum planning baseline is **18 cases**, consisting of 12 seeded defects and six clean controls, plus 12 additional corrected variants and up to 72 primary executions. The conditional 30-case benchmark has 18 defects and 12 controls, plus 18 additional corrected variants and up to 108 primary executions. L02 requires a missing relative internal destination returning 404. The eight planned negative challenges are separate. No full BugLab benchmark has been built or evaluated.

Freeze the evaluator-only manifest, development and reserved holdout partitions, fixture and detector versions, target scope, eligibility, scoring, comparison task and budget, and configuration. Preserve the initial holdout outcome. Solo-project reservation provides no independent blinding. Use one-to-one matching, deduplication, explicit denominators, and one designated primary test per eligible reproduced defect. The provisional repeat protocol uses three fresh contexts per variant without automatic retries.

Track detection, reproduction, evidence quality, regression validity, operations, and comparative usefulness. End-to-end verification yield is primary. Provisional targets are 90% for precision, clean controls, automated reproduction, generation coverage, and paired verification. Recall and F1 target 85%, yield targets 75%, evidence targets 85/100, verified findings require 100% mandatory evidence, and all eight negative challenges must be correctly classified. Preserve G01–G06 for incorrect verification, truthful evidence, source checksums, authorized actions, ground-truth separation, and disclosure. Unexecuted gates are unassessed. Run the focused Codex-assisted baseline under frozen rules. Manual QA is optional, and direct competitor execution is deferred. Resolve conditional rubric artifacts and incomplete corrected-side scoring before the final freeze. [Benchmark](../research/BENCHMARK_SPECIFICATION.md) · [Evaluation methodology](../research/EVALUATION_METHODOLOGY.md)

## Viability and transition dependencies

**Conditional GO** covers continued preparation. The confirmed allocation was 14 working days × five hours = 70 gross hours, with 14 hours protected and 56 planned. Early estimates are 37/55/88 hours. The 55-hour expected minimum leaves one planned hour. Recalculate hours actually remaining and confirm the workdays, especially because the proposed schedule spans 15 calendar dates. Use protected contingency for unexpected core delivery problems. Additional paid infrastructure has a zero target. [Viability assessment](../research/VIABILITY_ASSESSMENT.md)

The highest delivery priorities are schedule (TR16), unauthorized networking (TR04), and scope (TR11). Carry forward incorrect verification (TR01), browser integration (TR10), holdout leakage (TR08), evidence leakage (TR09), competition rules (TR17), overlap (TR12), and limited user validation (TR18–TR19). All 20 risks remain open. The official deadline, submission format, eligibility, judging requirements, and acceptance of a runnable local release need Master Discovery verification. Schedule approval is pending. [Risk register](../research/RISK_REGISTER.md#bb-01-008-delivery-priority)

Before Stage 02 can start, complete separately authorized remote review, stage PR validation and coordination review, and obtain explicit approval to merge and close Stage 01. Verify the actual merged `main` baseline after integration. Resolve or obtain explicit coordination disposition of schedule, official rules, and remaining operator capacity. Obtain explicit Stage 02 authorization. The roadmap calls for a dedicated Codex session and ChatGPT coordination chat, and `stage/02-plan` based on the latest approved merged `main`. [Roadmap](../ROADMAP.md)

## Decisions for Plan

| Decision area | Required Plan work |
| --- | --- |
| Architecture and technologies | Compare candidate stacks and direct CDP versus Playwright. Choose only after analyzing setup, browser support, reproducibility, and delivery effort. |
| Authorized execution | Specify permitted destinations, isolation and enforcement, redirect and subresource controls, safe navigation, and budgets. Develop the threat model and later scope tests. |
| Data and evidence | Design records, status semantics, retention, redaction, export formats, and traceability. |
| Detection and regression | Define detector interfaces and eligibility, reproduction design, trusted test generation, and paired verification and failure classification. |
| CLI and BugLab | Define CLI inputs, outputs and errors, and plan fixtures, corrected variants, controls, holdout separation, and benchmark preflight. Keep the optional web interface gated by core progress. |
| Testing and milestones | Trace each Must to executable acceptance work. Plan test layers, performance measurements, benchmark and focused comparison, dependencies, milestones, and a resource-loaded schedule. |
| Release and automation | Plan reproducible setup, packaging, evidence retention, submission and release steps, and automation under verified rules. Seek approval for consequential decisions. |

## Recommended entry sequence

Read the repository instructions before running Git for the baseline check in step 1.

1. Verify the approved merged `main` baseline and authorized Stage 02 branch provenance.
2. Review this handoff and linked requirements alongside [AGENTS.md](../../AGENTS.md).
3. Reconcile remaining engineering hours, workdays, and protected contingency.
4. Resolve outstanding coordination conditions.
5. Compare architecture and technology candidates.
6. Design authorization and verification boundaries.
7. Define implementation milestones and dependencies.
8. Establish requirements traceability through planned acceptance work.
9. Obtain approval for consequential decisions before implementing them.

## Repository and evidence references

The approved initialization baseline was `5faeda651990dc87a5f849caa8102199612c9bdc`. BB-01-009A started from local BB-01-008 commit `d7a4b21ce69f49d1341fb8f8d406d6fccf3c45ec`. Key local commits are the spike `5ee2dc043763f90ea1373bfbb007b5100e452a80`, synthesis `21fa975e1cc20ce66d8c9fcfa0b30470fd09f02d`, evaluation `8d409a492db3de073645d67466069b388ad3440f`, and requirements `5fe2feee38170019c9936530efd98796148aeced`. A merged Stage 01 baseline has yet to be verified. Record it from Git after the actual merge.

Use the [stage review](../research/UNDERSTAND_STAGE_REVIEW.md), [decision log](../DECISION_LOG.md), [project status](../../PROJECT_STATUS.md), [evidence index](../../evidence/EVIDENCE_INDEX.md), [model usage](../../evidence/model-usage.csv), and [audit evidence](../../evidence/01-understand/task-01-009A.md) for provenance and limitations.
