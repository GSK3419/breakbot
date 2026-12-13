# BreakBot product requirements and MVP definition

The operator approved this requirements baseline in BB-01-007 on 13 December 2026. The [project brief](PROJECT_BRIEF.md) defines the product and audiences. This document defines the MVP behavior and planned acceptance. The numerical targets, operational defaults, and Definition of Done are provisional. Implementation, architecture, and technology decisions belong to Plan.

## Acceptance references

The references below identify planned checks. E01–E06, V01–V08, and G01–G06 refer to the [evaluation methodology](research/EVALUATION_METHODOLOGY.md). Benchmark cases and N01–N08 refer to the [benchmark specification](research/BENCHMARK_SPECIFICATION.md). A requirement can span multiple checks, and these checks have yet to run.

| ID | Planned acceptance area | Evaluation reference |
| --- | --- | --- |
| A01 | Authorization, network boundaries, and allowed interactions | E05, G04, scope boundary tests |
| A02 | Bounded crawl, coverage, and operational records | E01, E05, valid and limited local scan cases |
| A03 | Category matching, detection, deduplication, and clean controls | E01, L/I/J cases and clean controls |
| A04 | Independent and report-driven reproduction | E02, reproduction outcome counts |
| A05 | Evidence and report correctness, completeness, and export | E03, G02, mandatory evidence check and rubric |
| A06 | Generation, healthy assertions, traceability, and executable export | E04, V01, G03 |
| A07 | Paired verification and negative classifications | E04, V02–V04 and V06–V08, G01–G03 and G06, N01–N08 |
| A08 | Complete workflow and usefulness of the interfaces and handoff | E06, V05, focused Codex baseline and local workflow walkthrough |
| A09 | BugLab fixture correctness, versioning, holdout separation, and reproducible evaluation | E01–E05, G05–G06, benchmark preflight |
| A10 | Local release, core test suite, licensing, and measured operation | E05, a clean supported environment, dependency review and release checks |

## Functional requirements

### Authorization and exploration

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR01 | Accept an authorized website URL. | Must | A supported, explicitly authorized local URL can start a scan. | A01 |
| FR02 | Validate target and scope before scanning. | Must | Missing authorization, malformed input, or disallowed destinations are rejected before target traffic. | A01 |
| FR03 | Discover reachable internal pages. | Must | A fixture with linked in-scope pages yields the reachable pages within the active limits. | A02 |
| FR04 | Normalize URLs and avoid unnecessary duplicate visits. | Must | Equivalent in-scope URLs produce one visit. Distinct eligible routes remain separate. | A02 |
| FR05 | Enforce page, depth, and execution-time limits. | Must | Boundary fixtures stop at the configured limits and record the limit reached. | A02 |
| FR06 | Prevent requests and navigation outside permitted scope. | Must | Out-of-scope top-level, redirect, and subresource attempts are blocked in defined tests and the decisions are recorded. | A01 |
| FR07 | Record visited, skipped, and failed pages. | Must | A scan that exercises all three dispositions includes each page with its outcome and applicable reason. | A02 |
| FR08 | Allow configuration of supported scan limits. | Should | A documented change to a limit changes the scan boundary and appears in the record. | A02 |

### Detection

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR09 | Detect supported broken internal links. | Must | Eligible DEF01 cases produce findings identifying the source anchor and confirmed 404 destination. | A03 |
| FR10 | Detect supported broken images. | Must | Eligible DEF02 cases produce findings with the image identity and supported loading or decode failure. | A03 |
| FR11 | Detect supported uncaught initialization exceptions. | Must | Eligible DEF03 cases produce findings with the uncaught exception identity and observation window. | A03 |
| FR12 | Distinguish healthy behavior from confirmed failures. | Must | Clean controls and corrected variants are scored separately, and observed failures require supporting evidence and reproduction before confirmation. | A03, A04 |
| FR13 | Deduplicate repeated defect observations. | Must | Repeated observations of one eligible occurrence yield one finding. Distinct occurrences remain separately identifiable. | A03 |
| FR14 | Record inconclusive observations separately. | Must | Pending resource and ambiguous observation cases appear with reasons and without a confirmed-defect label. | A03, A07 |

### Reproduction and evidence

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR15 | Attempt independent reproduction in a fresh execution context. | Must | The reproduction record shows a fresh context and the repeated observation on the same permitted target. | A04 |
| FR16 | Record successful and unsuccessful reproduction. | Must | A reproducible case and an unsuccessful attempt produce separate classifications with actual reasons. | A04 |
| FR17 | Capture defect-specific technical evidence. | Must | Each confirmed case contains the applicable evidence specified under DEF01–DEF03. | A05 |
| FR18 | Associate evidence with a unique defect identifier. | Must | Each artifact can be followed back to its defect, and distinct defects retain distinct IDs. | A05 |
| FR19 | Record environment and timestamps. | Must | A reviewer can identify the authorized target, browser and observation conditions, and when the events occurred. | A05 |
| FR20 | Generate actionable reproduction instructions. | Must | A report-driven reviewer can follow the documented preconditions and steps and identify the expected and observed outcome. | A04, A05 |
| FR21 | Capture screenshots when useful and practical. | Could | A relevant requested screenshot is linked to its observation and passes export redaction checks. | A05 |

### Reporting

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR22 | Generate a structured machine-readable report. | Must | A consumer can parse the selected format and recover required fields for the same finding IDs. | A05 |
| FR23 | Generate a human-readable report. | Must | A reviewer can locate the required fields and evidence without inspecting raw execution output. | A05 |
| FR24 | Describe expected and observed behavior. | Must | Both report forms state the two behaviors for the same case and distinguish them clearly. | A05 |
| FR25 | Present reproduction and verification status. | Must | Reports distinguish a reproduced defect, generated test, verified pair, and incomplete or unsuccessful outcome. | A05, A07 |
| FR26 | Export reports for developer workflows. | Must | Both report forms can be exported and used for a developer or external assistant handoff. | A05, A08 |
| FR27 | Provide severity or impact guidance when objectively supported. | Could | Any guidance cites observable evidence and identifies its scope. Unsupported business impact stays unassigned. | A05 |

### Regression generation

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR28 | Generate executable tests for eligible confirmed defects. | Must | Every supported category has an eligible case yielding a test runnable as instructed. Coverage and misses are reported. | A06 |
| FR29 | Generate tests from observed defect evidence. | Must | Review shows that test inputs are derived from the reproduced finding and generation receives no evaluator answers. | A06, A09 |
| FR30 | Assert expected healthy behavior. | Must | Inspection and paired execution show that the test checks the intended healthy state. | A06, A07 |
| FR31 | Associate generated tests with source defects. | Must | Test and defect references link in both directions through report or verification records. | A06 |
| FR32 | Preserve generated test-source integrity. | Must | The artifacts record the source checksum and a changed-source challenge prevents paired verification. | A06, A07 |
| FR33 | Export executable regression tests. | Must | An exported test can be executed in the documented supported environment with declared inputs. | A06 |

### Regression verification

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR34 | Execute generated tests against defective versions. | Must | The defective attempt is recorded with target variant, test ID, source checksum, configuration, and outcome. | A07 |
| FR35 | Validate intended failure reasons. | Must | The expected defect-specific assertion matches the recorded evidence. A mismatched failure receives no verified result. | A07 |
| FR36 | Execute identical tests against available corrected versions. | Must | Defective and corrected executions have matching source checksums and separate declared target versions. | A07 |
| FR37 | Validate corrected-version success. | Must | The unchanged test passes the approved corrected-side protocol and the result is recorded. | A07 |
| FR38 | Reject unrelated failures as verification success. | Must | Unavailable server, unrelated assertion, and other negative cases cannot produce a verified result. | A07 |
| FR39 | Detect and report inconsistent outcomes. | Must | Discordant repetitions remain visible and receive an inconclusive classification. | A07 |
| FR40 | Record incomplete verification when corrected behavior is unavailable. | Must | An intended defective failure without a corrected execution remains incomplete. | A07 |
| FR41 | Retain verification evidence and source checksums. | Must | Records contain paired variant IDs, configuration, attempt results, failure reasons, checksums, and evidence references. | A07, A05 |
| FR42 | Export verification records. | Must | Exported records preserve the outcome, evidence references, and source checksums for review. | A07 |

### Product usability and evaluation

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| FR43 | Provide a usable way to initiate scans. | Must | A developer following local instructions starts a valid scan through the CLI or delivered interface. | A08, A10 |
| FR44 | Present scan summaries and findings. | Must | A completed or interrupted scan shows counts, findings, and relevant failure or limit reasons. | A08 |
| FR45 | Provide access to reports, tests, and verification results. | Must | The user can locate available artifacts from the completed local workflow. | A08 |
| FR46 | Display scan progress. | Should | A longer controlled scan exposes observable progress and a terminal outcome. | A08 |
| FR47 | Provide a lightweight graphical interface. | Should | If delivered, the web interface supports starting a scan, reviewing results, and accessing exports. | A08 |
| FR48 | Provide a controlled BugLab benchmark. | Must | The target or approved fallback passes fixture preflight and includes the BL01–BL08 artifacts. | A09 |
| FR49 | Support reproducible benchmark evaluation. | Must | Another execution using the documented frozen versions and configuration can be initiated and scored by the same method. | A09, A10 |
| FR50 | Retain evaluation results and limitations. | Must | Reviewers can find raw counts, scores, unsuccessful cases, environment, deviations, and limitations. | A09 |

## Non-functional requirements

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| NFR01 | Enforce authorized network boundaries. | Must | Defined boundary tests block disallowed targets, redirects, subresources, and unrelated local services. | A01 |
| NFR02 | Avoid destructive or state-changing interactions. | Must | Defined fixtures record no prohibited submissions, credential actions, or intentional mutations. The supported target setup accounts for navigation side effects. | A01 |
| NFR03 | Enforce bounded resource consumption. | Must | Tests at documented page, request, time, and resource limits stop predictably with an explicit reason. | A01, A02 |
| NFR04 | Isolate browser execution contexts. | Must | A context independence check observes no shared fixture browser state between discovery, reproduction, or repeated verification contexts. | A04, A07 |
| NFR05 | Prevent sensitive information from leaking into exported evidence. | Must | Defined synthetic sensitive markers are removed or redacted from reports, evidence, and exports. | A05 |
| NFR06 | Safely serialize untrusted website-derived data. | Must | Defined adverse text inputs stay data in outputs and generated tests, and cannot change test instructions or functional scope. | A05, A06 |
| NFR07 | Produce consistent deterministic detection under equivalent supported conditions or disclose instability. | Must | Controlled repeats agree or preserve divergent outcomes and their classification. | A03, A07 |
| NFR08 | Distinguish infrastructure failures from defects. | Must | An unavailable target yields an infrastructure outcome and no intended-defect assertion match. | A07 |
| NFR09 | Preserve defect, test, and execution traceability. | Must | Sampled records resolve to the defect ID, test checksum, variant version, and execution results. | A05, A06, A07 |
| NFR10 | Provide reproducible installation and execution instructions. | Must | A documented clean supported environment can run the local release and locate outputs by following the instructions. | A10 |
| NFR11 | Operate without mandatory paid runtime AI services. | Must | The complete required workflow runs with no paid AI credentials or paid model calls. | A08, A10 |
| NFR12 | Provide understandable failure and validation messages. | Must | Defined invalid inputs, limits, and failed runs present the failing step and an actionable reason. | A01, A08 |
| NFR13 | Maintain automated tests for core behavior. | Must | The documented core suite exercises scope, detection, evidence, and verification integrity and passes on the release candidate. | A10 |
| NFR14 | Use dependencies with acceptable licensing. | Must | A review inventory identifies versions, terms, and acceptance for the intended distribution before adoption. | A10 |
| NFR15 | Measure and report execution performance. | Must | Evaluation records include the phase and elapsed timings, environment, and operational counts defined in E05. | A10 |
| NFR16 | Support straightforward local execution. | Must | Following the documented local setup and sample run produces the advertised reports and results. | A08, A10 |
| NFR17 | Separate core responsibilities maintainably. | Should | Plan and implementation review can map the major capabilities to distinct responsibilities without requiring a particular architecture. | A10 |
| NFR18 | Provide a responsive and accessible interface if implemented. | Should | Defined viewport, keyboard, label, and focus checks pass for the delivered core web flows. | A08 |

## Supported defect definitions

### DEF01 · Broken internal navigation

An eligible in-scope internal anchor leads to a confirmed HTTP 404, including supported redirect chains. Evidence includes source page, anchor identity, resolved destination, applicable redirect history, HTTP status, and reproduction outcome. The regression asserts that the current anchor leads to an available destination satisfying the supported navigation assertion. A valid correction can change the anchor destination.

External links, authentication restrictions, unsupported navigation schemes, known intentional errors, transient infrastructure failures, and ambiguous fragment or client-side behavior are outside initial defect scope.

### DEF02 · Broken conventional image

An eligible visible image exhibits a confirmed loading or decode failure under defined observation conditions. Evidence includes source page, image identity, selected resource URL, loading state, decode outcome, relevant response or intrinsic-size observations, and reproduction outcome. The regression asserts successful load and decode under the supported conditions.

Zero intrinsic width or an observation timeout alone leaves the cause unresolved. CSS backgrounds, intentionally empty images, pending lazy-loaded images, unsupported formats, and ambiguous observations are outside initial defect scope.

### DEF03 · Uncaught initialization exception

An uncaught page exception occurs within the supported initialization observation window. Evidence includes source page, message, relevant stack when available, observation timing, and reproduction outcome. The regression requires independent page availability and the relevant healthy initialization conditions. The targeted exception must be absent within the supported window.

Informational console messages, handled exceptions, unsupported delayed interactions, general business logic, and unsupported judgments of overall usability are outside initial defect scope.

### Benchmark eligibility

The [benchmark inventory](research/BENCHMARK_SPECIFICATION.md#candidate-seeded-defects) is a candidate design. L02 includes a reachable but wrong destination as an option. DEF01 requires confirmed HTTP 404, so a reachable wrong route is outside this MVP detector even if an expected route is known. Use an eligible missing relative destination for this candidate or obtain approval for an eligibility change before the freeze. I04 is eligible only for a visible conventional image selecting a resource that demonstrably fails under the supported settings. The fragment and lazy-load controls can exercise false-positive resistance. A clean control requires observable healthy behavior under the frozen conditions. If that behavior cannot be evaluated, report coverage and seek approval for any necessary eligibility adjustment before final evaluation. The benchmark inventory remains the record of the planned cases.

## Verification status semantics

| Concept | Meaning |
| --- | --- |
| Detected | An initial observation exists. |
| Reproduced | Independent reproduction succeeded. |
| Generated | An executable regression test exists. |
| Failure validated | Evidence shows the intended healthy-behavior assertion failed for the specific defect. |
| Verified | The intended defective failure was validated, the same test passed the corrected-side protocol, and all mandatory paired checks were met. |
| Not verified | A valid evaluation did not establish the required paired outcome. |
| Incomplete | A required verification input or execution is unavailable. An unavailable corrected variant leaves the result incomplete. |
| Inconclusive | Observations are insufficient, intermittent, or inconsistent. |
| Invalid | Execution or integrity conditions were violated. Record infrastructure and unrelated assertion outcomes separately. |

These concepts can coexist across workflow stages. Generation alone leaves paired verification outstanding. An infrastructure error never counts as an intended defect failure. Plan will define how statuses are represented and stored. [Verification decision matrix](research/EVALUATION_METHODOLOGY.md#verification-decision-matrix)

## Report requirements

Confirmed defect reports require a unique ID, category, source URL, relevant element or exception identity, expected and observed behavior, reproduction instructions and outcome, execution environment, observation timestamp, supporting technical evidence, and verification status.

Include a generated test reference, verification evidence, screenshots, network records, exception stack, and applicable limitations where relevant. Give an explicit unavailable or not-applicable reason for each missing required item. An item that is mandatory for verification must be present for a verified claim. Both human-readable and machine-readable forms are required. Defer exact formats and schemas to Plan.

## Initial security boundaries

The initial release is for explicitly authorized local websites. A local address alone confers no authorization. Verify the target authorization and permitted origins and destinations before navigating. Enforce scope for redirects and subresources and block unrelated local services. Enforce request, page, depth, execution-time, and resource budgets.

Exclude arbitrary form submissions, authentication, credential collection, and intentional destructive interactions. Navigation can still cause application-side effects, so evaluate on supported authorized setups with controlled state. Treat website-derived content as untrusted data, serialize it safely, and redact sensitive evidence before export. Plan will define enforcement mechanisms and detailed threat modeling. Browser request interception alone is insufficient as a security boundary. Passing scope tests establishes the observed behavior on those tests, with broader security still unestablished.

### Proposed planning defaults

| Control | Proposed default |
| --- | --- |
| Maximum pages | 20 |
| Maximum crawl depth | 2 |
| Discovery budget | 120 seconds, applying to discovery only |
| Execution concurrency | 1 |
| Initial browser family | Chromium candidate |
| Authentication | Disabled |
| External navigation | Blocked |

Plan defines exact timeout and cancellation behavior, request and resource budgets, and supported environments. The defaults are planning inputs and do not predict measured performance.

## MVP prioritization and delivery

| Priority | Scope |
| --- | --- |
| Must | Authorized bounded scanning, all three approved defect categories, independent reproduction, technical evidence, human-readable and machine-readable reporting, executable test generation and export, intended-failure validation, paired verification, clear unsuccessful and incomplete outcomes, report and verification export, a runnable local product, BugLab, reproducible evaluation, and core security and integrity tests. |
| Should | Lightweight web interface, scan progress, configurable scan limits, clear results presentation, straightforward installation, and a maintainable reusable workflow. Basic local execution, results access, and reproducible setup remain Must requirements. |
| Could | Screenshot previews, scan history, report comparison, optional AI explanations, automated accessibility checks, and responsive overflow checks. The last two are deferred from the initial core. |
| Won't in the initial release | Automatic repair, unrestricted public scanning, authentication, form submissions and payments, security vulnerability scanning, comprehensive visual testing or accessibility compliance, multi-agent runtime orchestration, enterprise user management, and mandatory runtime LLM integration. |

The approved delivery goal is a lightweight web interface. A complete runnable CLI is the approved minimum fallback, and the workflow must run independently of the graphical interface. The initial release is local rather than a hosted multi-user platform. Public deployment requires separate approval and security review. A runnable release's competition eligibility depends on verified official rules. Plan retains direct CDP and Playwright as candidates. Frameworks, database, hosting, runtime library, and production component design remain open.

## BugLab requirements

| ID | Requirement | Priority | Observable acceptance condition | Planned check |
| --- | --- | --- | --- | --- |
| BL01 | Provide intentionally defective cases. | Must | Fixture preflight reproduces the expected seeded defects for approved eligible cases. | A09 |
| BL02 | Provide corresponding corrected variants. | Must | Each seeded eligible defect maps to a corrected variant preflighted for healthy behavior. | A09 |
| BL03 | Provide healthy control cases. | Must | Preflight confirms the declared healthy behavior under frozen observation conditions. | A09 |
| BL04 | Keep ground truth evaluator-only. | Must | Input and source review shows detection and generation cannot access the manifest answers. | A09 |
| BL05 | Support development and reserved holdout partitions. | Must | A frozen manifest identifies both partitions, and first holdout outcomes remain available for review. | A09 |
| BL06 | Provide negative verification challenges. | Must | The evaluation setup can exercise all eight challenges and record their actual classifications separately. | A07, A09 |
| BL07 | Support repeatable local execution. | Must | The documented commands and frozen configuration can run the benchmark locally in the supported environment. | A09, A10 |
| BL08 | Preserve benchmark version and evaluation configuration. | Must | Artifacts identify fixture and manifest versions, checksums where applicable, and a reproducible configuration. | A09 |

The provisional target is 30 cases (18 seeded defects and 12 clean controls) plus 18 corrected variants, with up to 108 primary paired executions. The approved fallback is 18 cases (12 seeded defects and six clean controls) plus 12 corrected variants, with up to 72 primary paired executions. These planned totals assume one primary test per seeded defect and three runs per variant. Eight negative challenges are separate. [Benchmark inventory and evaluation conditions](research/BENCHMARK_SPECIFICATION.md)

## Evaluation targets and integrity gates

The [evaluation methodology](research/EVALUATION_METHODOLOGY.md#provisional-quantitative-targets) is authoritative for denominators and scoring. Provisional targets are precision ≥90%, recall ≥85%, F1 ≥85%, clean-control pass rate ≥90%, automated reproduction ≥90%, regression generation coverage ≥90%, paired verification ≥90%, end-to-end verification yield ≥75%, mean evidence quality ≥85/100, complete mandatory evidence for 100% of verified findings, and all eight negative challenges correctly classified. These are targets, with formal numerical release criteria pending.

Preserve mandatory G01–G06: zero observed incorrect verifications, no fabricated or materially misleading evidence, matching source hashes on verified pairs, zero observed unauthorized actions in defined scope tests, no ground-truth access by detection or generation, and disclosure of failed, skipped, and inconclusive outcomes. An unexecuted gate is unassessed. [Mandatory integrity gates](research/EVALUATION_METHODOLOGY.md#mandatory-integrity-gates)

## Provisional MVP Definition of Done

Evaluate completion against the applicable approved criteria. The items below are proposed checkpoints and remain unevaluated at this stage.

### Product completion

1. A runnable BreakBot release exists.
2. Authorized bounded scanning works.
3. All three approved defect categories are supported.
4. Confirmed defects contain actionable evidence.
5. The workflow generates executable regression tests.
6. Intended failures are correctly validated.
7. Corrected-version verification works.
8. Incomplete, unsuccessful, and invalid outcomes are reported accurately.
9. Reports, tests, and evidence can be exported.

### Evaluation and release validation

10. BugLab target or approved fallback is implemented.
11. Benchmark evaluation is executed and documented.
12. Mandatory integrity gates are assessed and passed.
13. Core automated tests pass.
14. Installation and usage instructions are reproducible.

The focused Codex baseline is an approved evaluation obligation. If it cannot be completed, document the deviation and obtain coordination approval.

### Competition submission readiness

15. The public repository and meaningful Git history are preserved.
16. Competition evidence and actual model usage are documented.
17. A live demonstration or runnable release satisfies verified competition rules.

### Approved scope reduction order

1. Remove optional AI explanations and additional defect categories.
2. Remove scan history, screenshot previews, and interface enhancements.
3. Use the approved 18-case BugLab fallback.
4. Replace the graphical interface with the runnable CLI fallback if needed.
5. Refer any reduction of the three approved core defect categories to Master Discovery for approval.

Every reduction preserves intended-failure validation, evidence integrity, authorized scope enforcement, accurate verification classification, and truthful reporting. Record any approved core scope change in requirements, benchmark eligibility, and evaluation denominators before final execution.
