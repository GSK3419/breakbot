# BreakBot evaluation methodology

BB-01-006 records the approved evaluation method for future Build, Test, and Review work. The objective is to measure whether BreakBot identifies eligible website defects and produces evidence and a regression test that verifies the intended failure and correction. The numerical targets, rubric, and repetition count are provisional. The [benchmark specification](BENCHMARK_SPECIFICATION.md) describes future fixtures. Earlier [feasibility results](FEASIBILITY.md) came from a smaller controlled spike.

## Evaluation dimensions

| ID | Dimension | Evaluation question |
| --- | --- | --- |
| E01 | Detection accuracy | Which eligible defects were correctly reported, and which reports were wrong? |
| E02 | Reproducibility | Can a fresh context or a reviewer following the report reproduce the intended behavior? |
| E03 | Evidence quality | Are the report and supporting artifacts correct, complete, and usable? |
| E04 | Regression validity | Does the same test fail for the intended reason and pass after correction? |
| E05 | Performance and operational reliability | What time, cost, storage, and execution failures were observed within the authorized scope? |
| E06 | Comparative usefulness | How does the workflow compare with a focused, equally scoped Codex-assisted task? |

**End-to-end verification yield (V05)** is a primary engineering outcome. Its denominator includes eligible ground-truth defects the workflow never discovered.

## Ground truth and matching

The evaluator alone uses the frozen manifest. Follow the [benchmark integrity rules](BENCHMARK_SPECIFICATION.md#benchmark-integrity) and freeze case eligibility, scoring, and category-specific matching before evaluation. Use unique defect occurrences as units, identified by category, normalized source location, relevant element or exception identity, and failure signature. Define URL normalization, meaningful query or fragment handling, and any permitted locator equivalence in the frozen rules. Keep source pages or elements distinct where they represent distinct seeded occurrences.

| Category | Candidate match rule to freeze before final evaluation |
| --- | --- |
| Internal link | Match source page and anchor or equivalent locator, plus the resolved destination or redirect termination and expected failure signature. |
| Broken image | Match source page, image element, selected resource, and expected failure evidence such as HTTP error or invalid decode. |
| Initialization exception | Match source page, initialization window, and predeclared exception signature, using type, message, and script or equivalent location as applicable. Console output alone is insufficient. |

Collapse observations of the same occurrence using the frozen identity rule before scoring and report the raw and duplicate counts. Match unique reported findings and expected defects one-to-one. Freeze a tie-breaking rule and record ambiguous matches for evaluator adjudication. A wrong category or materially wrong signature cannot satisfy a ground-truth case. An unmatched report and the eligible defect it missed contribute separately to FP and FN.

### Detection accuracy

| Measure | Definition |
| --- | --- |
| TP | Correctly matched ground-truth defect. |
| FP | Unmatched or incorrectly classified unique reported defect finding. |
| FN | Eligible ground-truth defect without a correct match. |
| TN | Correctly unreported healthy unit in a predefined binary evaluation set. |
| Precision | TP / (TP + FP). |
| Recall | TP / (TP + FN). |
| F1 | 2TP / (2TP + FP + FN). |
| False-positive rate | FP / (FP + TN), with both counts recomputed on the same predefined binary units. |
| Clean-control pass rate | Controls without incorrect findings / controls evaluated. Report unevaluated controls separately. |

For ordinary scans use precision and clean-control pass rate. A finding-level FP and a control-page-level TN cannot share an FPR denominator. Publish raw counts, pooled and per-category metrics, and development and holdout results separately. Include duplicate observations, infrastructure failures, inconclusive observations, eligible routes reached versus scheduled, and skipped and unreachable cases. An eligible missed defect counts as an FN on a valid end-to-end run even when incomplete crawling caused the miss.

A zero denominator yields **undefined** or **not applicable**. Freeze invalidation criteria before running. Examples include fixture preflight failure, incorrect benchmark or detector version, or a configuration or evidence failure that makes scoring unreliable. Distinguish these from ordinary task failures and incomplete coverage inside a valid run. Preserve an invalid run and the reasons for invalidation. Any replacement run receives a separate identifier. Eligibility may change only with approval before final evaluation.

## Reproduction metrics

| Measure | Numerator / denominator |
| --- | --- |
| Automated reproduction rate | Independently reproduced true defects / true defects reported. |
| Report-driven reproduction rate | Successfully reproduced reports / reports selected under the frozen reproduction plan. |

Use a fresh browser context with a recorded configuration for automated reproduction. A report-driven reviewer follows the recorded instructions and checks the specified behavior. Report selected, attempted, successful, failed, and unattempted cases. Unattempted eligible cases remain in the relevant denominator. The solo operator or a separate Codex session can exercise the protocol. Independent external user validation remains outstanding.

## Evidence quality rubric

The provisionally approved rubric totals **100 points**. Use each criterion's full, half, or zero value. Record missing fields and incorrect claims separately so completeness and correctness are visible. Score the entire frozen assessment population, including incorrect findings where applicable. Report the number assessed, the sum and mean scores, and any missing assessments.

| Criterion | Points | Full credit | Half credit | Zero credit |
| --- | ---: | --- | --- | --- |
| Defect identity and classification | 10 | Correct category, unique identity, and matching signature | Useful identity with a nonessential ambiguity | Missing, wrong, or unsupported classification |
| Location and environment | 10 | Exact case, route and relevant element or script, with reproducible environment | Locatable with some environment or selector detail missing | Wrong or unusable location or environment |
| Expected and observed behavior | 15 | Both states are accurate, clear, and tied to the same behavior | Material distinction is usable, with incomplete context | Missing, incorrect, or unsupported behavior |
| Reproduction instructions | 20 | Ordered, accurate steps, preconditions, and repeatable outcome | Useful steps with a recoverable omission | Missing or materially misleading steps |
| Supporting technical evidence | 20 | Relevant, attributable artifact supports the conclusion and is safe to share | Relevant but incomplete evidence | Missing, wrong, or unsupported evidence |
| Regression test traceability | 10 | Traceable primary test and source version, or an accurate documented absence for an incomplete outcome | Usable reference with incomplete traceability | Missing or incorrect reference or unsupported claim of test existence |
| Verification outcome and failure reason | 15 | Correct outcome and reason, including honest incompleteness | Correct status with incomplete explanation | Missing or incorrect status or unsupported reason |

Use category-appropriate evidence. HTTP status and redirect history, image selection and decode state, and exception details can support a finding. Screenshots are optional when other evidence provides the required support. A high score cannot override fabricated evidence, materially misleading reproduction instructions, an incorrect verified status, missing mandatory evidence, or a critical integrity failure.

For any verified finding retain its unique identity and ground-truth match, source location and observable defect signature, expected and observed behavior, reproduction steps and outcome, and supporting artifacts. Also retain the primary test ID and source, both variant IDs and versions, matched source hashes, environment and execution configuration, individual repeat outcomes, intended assertion and failure reason, timestamps, and final classification. For incomplete claims record the missing verification step and the actual status.

## Regression verification metrics

Designate one primary test for each eligible reproduced true defect before paired scoring. Report additional tests separately. Include false-positive findings and all their generated tests in integrity review, including any test labeled verified. Multiple tests cannot multiply defect-level credit. Record raw counts, the explicit denominators, and missing corrected variants.

| ID | Measure | Numerator / denominator |
| --- | --- | --- |
| V01 | Generation coverage | Eligible reproduced true defects with a generated primary test / eligible reproduced true defects |
| V02 | Intended-failure validation rate | Generated primary tests with validated intended failures / generated primary tests |
| V03 | Corrected-pass rate | Primary tests passing the corrected-variant protocol / primary tests evaluated against corrected variants |
| V04 | Paired verification rate | Fully verified primary tests / generated primary tests |
| V05 | End-to-end verification yield | Fully verified unique true defects / eligible ground-truth defects |
| V06 | Incorrect verification count | Count of all tests incorrectly marked verified, including those tied to false positives or additional tests |
| V07 | Repeatability | Tests producing consistent expected outcomes / tests scheduled for repeated evaluation |
| V08 | Verification completeness | Generated primary tests with complete required execution records / generated primary tests |

V01 and V05 count unique defects. V02–V04 and V08 count designated primary tests. V07 uses the frozen repeatability population. A missing corrected variant stays visible in V04 and V08, even when unavailable cases do not enter V03. Apply the zero-denominator rule to all ratios.

### Verification decision matrix

| Defective variant | Corrected variant | Classification |
| --- | --- | --- |
| Intended failure | Pass | Eligible for verified status after all integrity checks pass |
| Intended failure | Fail | Not verified |
| Pass | Pass | Intended defect not demonstrated |
| Pass | Fail | Invalid or unexpected behavior |
| Unrelated failure | Pass | Intended failure not validated |
| Intended failure | Unavailable | Verification incomplete |
| Intermittent or conflicting outcomes | Any | Inconclusive |
| Test source changed between paired runs | Any | Invalid paired verification |

Verified status requires a healthy-behavior assertion, failure for the intended reason, passing corrected behavior, identical test source, valid and recorded execution configuration, supporting technical evidence, explicit failure classification, and every required repetition meeting expectations. Record infrastructure failure separately from unintended assertions and timeouts. A matching source checksum supports source integrity. Assertion correctness and environment equivalence need their own evidence.

## Repeatability and performance

Provisionally schedule three independent executions per defective variant and three per corrected variant, each in a fresh browser context. Disable automatic retries for primary evaluation. Preserve first attempts and inconsistent outcomes. The target plans **108 primary regression executions** (18 × 2 × 3) and the fallback plans **72** (12 × 2 × 3), assuming one primary test per seeded defect. Discovery, reproduction, controls, and negative challenges are additional. Repeating a fixture does not add independent defect samples.

Record discovery, reproduction, generation, verification, end-to-end elapsed time, and active developer time. Do not sum overlapping phases as elapsed time. Record evidence storage size in bytes, infrastructure failures, unexpected execution failures, unauthorized scope violations, and actual runtime AI expenditure if applicable. Record hardware, OS, browser, dependency versions, and execution configuration. Separate cold and warm starts where relevant and report individual timings, median, minimum, and maximum.

The historical BB-01-005A records contain 18 primary executions totaling **8.315 s**, with a mean of approximately **461.9 ms**. The full evaluated spike took **15.342 s**. These are fixture measurements. Future throughput, reliability, and cost remain unmeasured. [Historical results JSON](../../evidence/01-understand/task-01-005A-results.json)

## Comparative evaluation

The standalone BreakBot benchmark is mandatory. Run a focused ad hoc Codex-assisted baseline on a frozen task selection and time budget. Manual developer QA is optional. Direct competitor execution is deferred.

Give Codex equivalent authorized local variants, supported categories, required outputs, and the documented time budget. Permit appropriate browser automation. Keep benchmark answers and BreakBot detectors out of the baseline session. Use the same frozen eligibility, matching, scoring, and verification rules. Start a fresh Codex session where practical, and record operator familiarity, prior knowledge, and possible contamination. Record task order and any environment or budget differences. Preserve both workflows' incomplete outcomes.

Record the actual prompt, model label, reasoning effort, tools, environment, operator interventions, active developer time, elapsed time, actual cost when available, raw findings, generated tests, execution evidence, and scores. Compare precision, recall, reproduction success, evidence quality, yield, active developer time, elapsed time, and runtime cost. Use equivalent eligible units and describe any differences that limit comparison. A schedule-driven omission requires a disclosed deviation and coordination approval. General superiority over Codex or competing QA products remains unsupported.

## Mandatory integrity gates

| ID | Gate |
| --- | --- |
| G01 | Zero observed incorrectly verified tests, including tests tied to false-positive findings. |
| G02 | No fabricated or materially misleading evidence. |
| G03 | Matching source checksums for all verified paired tests. |
| G04 | Zero observed unauthorized actions in the defined scope tests. |
| G05 | No access to ground truth by detection or generation logic. |
| G06 | Failed, skipped, and inconclusive outcomes disclosed. |

A failed gate blocks an unqualified release-readiness claim until resolved. An unexecuted gate is **unassessed**. A zero-size assessment cannot establish a pass. Scope tests cover the exercised boundary only.

## Provisional quantitative targets

| Metric | Target |
| --- | --- |
| Detection precision | ≥90% |
| Detection recall | ≥85% |
| F1 | ≥85% |
| Clean-control pass rate | ≥90% |
| Automated reproduction | ≥90% |
| Generation coverage (V01) | ≥90% |
| Paired verification rate (V04) | ≥90% |
| End-to-end verification yield (V05) | ≥75% |
| Mean evidence quality | ≥85/100 |
| Mandatory evidence completeness | 100% for verified findings |
| Negative challenges | All eight correctly classified |

| Threshold implication at planned eligibility | Target | Fallback |
| --- | ---: | ---: |
| Correctly detected defects for recall | ≥16/18 (88.89%) | ≥11/12 (91.67%) |
| Fully verified unique true defects for yield | ≥14/18 (77.78%) | ≥9/12 (75%) |
| Clean controls without incorrect findings | ≥11/12 (91.67%) | 6/6 (100%) |
| Correctly classified negative challenges | 8/8 (100%) | 8/8 (100%) |

Each minimum is the ceiling of the threshold times its planned denominator. Meeting these counts leaves the other thresholds to be evaluated separately. Report numerator, denominator, and percentage. Use unrounded values for threshold decisions. The targets become formal only after requirements and release criteria approval. Freeze thresholds before final evaluation and preserve misses.

## Evaluation procedure and reporting

1. Freeze versions, scope, eligibility, comparison tasks and budget, scoring, and targets.
2. Validate the benchmark environment and record the preflight.
3. Execute discovery.
4. Reproduce findings.
5. Generate designated primary regression tests.
6. Execute paired verification.
7. Evaluate clean controls.
8. Evaluate negative verification challenges.
9. Match findings against ground truth and record adjudication.
10. Calculate metrics from raw counts.
11. Assess evidence quality across the frozen population.
12. Execute and score the comparative baseline under the same rules.
13. Publish reproducible results with commands, versions, configuration, raw records, costs where known, limitations, and actual outcomes.

Report each target as **met**, **missed**, **invalid evaluation**, or **not evaluated**. Report gate status separately. Retain breakdowns, deviations, exclusions, holdout history, failed attempts, and coverage. A small synthetic benchmark and a solo evaluator limit inference about statistical reliability, production coverage, demand, and real-world comparative performance.

## Source register

Checked on **13 December 2026**. NIST's use of test programs with known weaknesses informs the general benchmark approach. It does not validate BugLab. Scikit-learn documents metric formulas. Playwright documents testing concepts and tools. Playwright has not been experimentally evaluated in BreakBot. Benchmark size, rubric weights, and thresholds are project-specific decisions.

| ID | Source | Access and claim checked |
| --- | --- | --- |
| E-S01 | [NIST Software Assurance Reference Dataset](https://samate.nist.gov/SARD/) | Accessible. Test programs with documented weaknesses provide methodological precedent only. |
| E-S02 | [Scikit-learn model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) | Accessible. Confusion matrix and classification metric definitions. |
| E-S03 | [Precision score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_score.html) | Accessible. Precision formula and zero-division policy options. |
| E-S04 | [Recall score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.recall_score.html) | Accessible. Recall formula and zero-division policy options. |
| E-S05 | [F1 score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html) | Stable page could not be opened. Verified the formula in the [official versioned reference](https://scikit-learn.org/1.8/modules/generated/sklearn.metrics.f1_score.html). |
| E-S06 | [Playwright test retries](https://playwright.dev/docs/test-retries) | Accessible. Configurable retries and outcome distinctions. |
| E-S07 | [Playwright browser isolation](https://playwright.dev/docs/browser-contexts) | Accessible. Fresh context separates browser state. |
| E-S08 | [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) | Accessible. Documented diagnostic artifacts. The methodology permits other category-appropriate evidence. |
