# BreakBot architecture proposal

**Status · 13 December 2026.** BB-02-003 approved the modular CLI, controller and supervised worker. BugLab topology and browser selection remain conditional. The security mechanism, detailed semantics and module organization remain proposed. The remainder of this document preserves the BB-02-002 comparison. The delivery baseline is a complete local CLI and 18-case BugLab across all three approved defect categories. [Operator dispositions](DECISION_LOG.md#bb-02-003-operator-dispositions) · [Security design](SECURITY_DESIGN.md) · [Requirements](REQUIREMENTS.md) · [Understand handoff](handoffs/01-understand.md) · [Technology comparison](TECH_STACK.md)

**Design reconciliation · 14 December 2026.** BB-02-008C approved regression readiness and semantics, froze the platform-independent record and CLI design, and approved scoring, benchmark inventory and test planning. Treat earlier references to pending approval of those areas below as historical. The security mechanism, browser, topology and product execution remain gated. [Current dispositions](DECISION_LOG.md#bb-02-008c-operator-dispositions)

## Application and execution alternatives

| Alternative | Advantages | Costs and disposition |
| --- | --- | --- |
| Modular local CLI, one controller with bounded execution processes | One install and local data ownership. Pure core logic can be tested independently. Browser and test lifetimes can be supervised. | IPC, cleanup, and independent egress controls add work. Proposed in BB-02-002 and approved in BB-02-003. Detailed enforcement remains gated. |
| Entire workflow in the controller process plus browser | Least application plumbing and easiest initial debugging. | Test hangs or failures share the controller lifecycle. Broadens access to local artifacts and environment. Keep pure orchestration, normalization, and rendering in the controller. |
| Local or distributed API, workers, queue, and database | Independent deployment, persistent job recovery, and higher parallel throughput. | Adds service management, secrets, serialization, and release work. Current local workflow and concurrency do not justify it. Reconsider only after a separately approved need. |

Use one controller with one active operation by default. A supervised execution process and its browser descendants handle page-facing work and trusted generated test execution. Reuse the worker implementation across phases, with deliberate process lifetimes and fresh browser contexts per independent attempt. A process boundary supports cleanup and limits accidental access. The actual authority boundary depends on operating-system enforcement and the supported environment. [Security and browser comparison](TECH_STACK.md#browser-automation-and-security)

## Components and dependencies

Arrows show calls or data flow. The evaluator invokes the same public CLI workflow as an operator. Only evaluation has access to benchmark answers.

```mermaid
flowchart LR
    Operator --> CLI
    Evaluator[BugLab evaluator] --> CLI
    Evaluator --> Manifest[Evaluator-only manifest]
    Evaluator --> Fixtures[Local fixture host]
    CLI --> Workflow[Local workflow controller]
    Workflow --> Authorization[Authorization and budgets]
    Workflow --> Worker[Supervised execution worker]
    Worker --> Browser[Chromium via browser adapter]
    Browser --> Boundary[Independently enforced network boundary]
    Boundary --> Target[Authorized local target or fixture]
    Worker --> Observation[Exploration and category observations]
    Observation --> Findings[Normalized findings and reproduction]
    Findings --> Templates[Deterministic test generation]
    Templates --> Workflow
    Workflow --> Verification[Execution and pair verification]
    Findings --> Evidence[Evidence and artifact store]
    Verification --> Evidence
    Evidence --> Reports[JSON and Markdown exports]
    Reports --> Evaluator
```

The CLI translates operator input into a workflow request. The controller uses narrow execution and artifact interfaces. Authorization, normalization, detector decision logic, and pair evaluation depend on explicit inputs and normalized observations. Browser, process, filesystem, CLI, and future UI adapters depend on those core interfaces. The fixture host serves isolated benchmark states. The evaluator owns matching, scoring, eligibility, and holdout history. The application receives authorized target descriptors and its own observations. Keep evaluator-only files outside worker inputs and readable execution paths in benchmark runs.

### Pipeline and ownership

1. **Authorize and budget.** Validate target and scope before traffic. Establish supported environment, network boundary, and per-run limits. Stop before navigation if the required boundary is unavailable.
2. **Explore and observe.** Discover eligible pages and deduplicate visits within bounds. Observe links, image selection and decode, and uncaught initialization exceptions. Record visited, skipped, failed, and inconclusive observations with reasons. Keep the browser adapter responsible for lifecycle and raw signals. Keep detectors responsible for category-specific eligibility and conclusions.
3. **Reproduce and normalize.** Revisit in a fresh context. Correlate source identity, signature, environment, and evidence. Confirm only reproduced supported defects. The controller owns IDs and records. The worker returns bounded observations and artifact candidates.
4. **Generate and verify.** Generate a trusted, portable test from structured reproduced evidence. Treat website fields as data and validate them before interpolation or export. Run the same test bytes against separately authorized defective and corrected variants, in fresh contexts, with integrity and environment records. Keep individual outcomes distinct from the overall verification decision. The verification layer owns that decision and grounds it in the intended assertion, repeat outcomes, and supporting evidence.
5. **Persist and export.** Keep a run's evidence and tests in a scoped local directory. The artifact layer owns paths, staged writes, integrity references, and run finalization. Reports render from the same validated records in JSON and Markdown. Redact and validate before export. Preserve partial runs and support export of their actual status. A future loopback UI can invoke the same workflow and read safe outputs if separately approved.

An invalid scope or missing enforcement stops execution before traffic. A per-page observation failure becomes a recorded disposition where proceeding remains authorized. Cancellation or loss of the execution boundary stops new work, initiates bounded cleanup, and preserves partial records. A worker crash, infrastructure failure, write failure, or integrity mismatch cannot produce a verified claim. Define exact state transitions and retry, cancellation, recovery, and output behavior in the designated follow-on tasks.

| Area | Proposed approach | Tradeoff and alternative |
| --- | --- | --- |
| Browser lifetime | Reuse a supervised browser where valid within a phase and open a fresh context for every independent reproduction or verification attempt. Restart at a stronger boundary when policy or failed cleanup requires it. | A new browser process for every attempt reduces state carryover further but adds startup and cleanup overhead. One shared context makes fresh reproduction and repeatability claims untenable. Measure phase and context lifecycle before choosing reuse limits. |
| Exploration and detectors | Use a bounded internal exploration queue and a separate detector per approved category. Feed detectors observed DOM and network facts. | Fixed URL lists improve repeatability in fixtures but miss the CLI reachability requirement. Generic free-form exploration widens scope and weakens reproducibility. |
| Evidence capture and normalization | Normalize observations into stable case and defect references, with category evidence and provenance attached. Retain only bounded diagnostic artifacts needed to support claims. | A raw trace is useful for diagnosis but burdens review, storage, and redaction. Flattening everything into report prose loses execution traceability and machine reuse. |
| Report formats | Versioned JSON and Markdown from the same validated records. Escape site-derived content in the human-readable rendering. | Static HTML adds rendering and active-content concerns. CSV is convenient for flat exports but awkward for multiple attempts, evidence references, and nested outcomes. |

### Proposed module organization

| Location | Responsibility |
| --- | --- |
| `src/cli`, `src/workflow` | CLI entry, orchestration, progress and result projection |
| `src/policy`, `src/execution` | Scope and budgets, browser adapter, worker supervision |
| `src/exploration`, `src/detection`, `src/findings` | Crawl queue, category detectors, reproduction, identities |
| `src/regression` | Test templates, execution adapter, integrity and pair evaluation |
| `src/evidence`, `src/reporting` | Artifact lifecycle, validated records, export rendering |
| `buglab/fixtures`, `buglab/evaluation` | Local variants and fixture host, isolated evaluator and manifests |
| `test/` | Core unit checks, integration and browser E2E checks |

Test pure decisions using scripted observations, policy and process failures using controlled integration fixtures, and complete product behavior using authorized BugLab runs. Bound extensions to the three detector interfaces, evidence and report rendering, browser integration, and optional alternate UI entry. Start with one implementation per interface. CI supports reproducible checks. Independent approval and evidence govern release readiness. [Evaluation methodology](research/EVALUATION_METHODOLOGY.md)

## Requirements reconciliation

Each inclusive range gives all its requirements the listed proposed disposition. The priority and planned acceptance references are copied from the approved rows. Approved requirement text and observable acceptance conditions remain in [REQUIREMENTS.md](REQUIREMENTS.md). Detailed requirement-to-test traceability belongs to BB-02-006.

| Requirement IDs | Priority | Planned checks | Proposed responsibility and dependencies |
| --- | --- | --- | --- |
| FR01–FR02 | Must | A01 | CLI and policy validate the operator's authorized target before execution. |
| FR03–FR05 | Must | A02 | Explorer owns reachability and normalization. Controller and supervisor enforce exploration limits. |
| FR06 | Must | A01 | Policy and independent execution boundary govern navigation, redirects, and subresources. |
| FR07 | Must | A02 | Explorer sends visited, skipped, and failed dispositions to evidence. |
| FR08 | Should | A02 | If allocated, CLI supports overrides of approved limits through policy validation and execution records. Core enforcement of effective bounds remains mandatory. |
| FR09–FR11 | Must | A03 | Three detector modules consume browser and network observations for DEF01–DEF03. |
| FR12 | Must | A03, A04 | Findings correlate supported observations and reproduction. Evaluator scores controls and corrections separately. |
| FR13 | Must | A03 | Findings owns occurrence identity and deduplication. |
| FR14 | Must | A03, A07 | Findings and verification preserve inconclusive observations and causes. |
| FR15–FR16 | Must | A04 | Reproduction requests fresh execution contexts and records successes and unsuccessful attempts. |
| FR17–FR19 | Must | A05 | Evidence owns category-specific artifacts, defect references, timestamps, and environment. |
| FR20 | Must | A04, A05 | Reproduction and reporting provide actionable preconditions, steps, and outcomes. |
| FR21 | Could | A05 | Evidence supports linked and redacted screenshots where useful. |
| FR22–FR24 | Must | A05 | Reporting renders machine and human views from one validated record. |
| FR25 | Must | A05, A07 | Reporting carries reproduction, generation, and verification outcomes from their owners. |
| FR26 | Must | A05, A08 | Export provides reports for developer and assistant handoff. |
| FR27 | Could | A05 | Reporting includes impact guidance only when supported by observations. |
| FR28 | Must | A06 | Regression generation supplies an executable template per eligible category and records coverage. |
| FR29 | Must | A06, A09 | Templates take reproduced evidence. Evaluator inputs are outside the workflow. |
| FR30 | Must | A06, A07 | Templates assert healthy behavior and pair evaluation validates the intended failure. |
| FR31 | Must | A06 | Regression and evidence link generated tests and defect records in both directions. |
| FR32 | Must | A06, A07 | Regression and evidence record test-source integrity and invalidate changed-source pairs. |
| FR33 | Must | A06 | Export and packaging provide executable tests and declared run inputs. |
| FR34–FR40 | Must | A07 | Regression execution and verifier own defective runs, intended failures, identical corrected runs, healthy passes, unrelated failures, inconsistent runs, and missing corrections. |
| FR41 | Must | A07, A05 | Evidence retains attempts, variants, configuration, failure reasons, and checksums. |
| FR42 | Must | A07 | Export preserves verification outcomes, evidence links, and source hashes. |
| FR43 | Must | A08, A10 | CLI and release setup provide a usable scan entry point. |
| FR44–FR45 | Must | A08 | CLI and reports surface summaries, dispositions, and artifact access. |
| FR46–FR47 | Should | A08 | If allocated, CLI progress comes from workflow events on the diagnostic stream. The conditional UI uses that workflow and safe exports. Both remain outside current allocation. |
| FR48 | Must | A09 | BugLab fixture host and evaluator deliver the controlled benchmark. |
| FR49 | Must | A09, A10 | Evaluator and release instructions preserve frozen configuration and repeatability. |
| FR50 | Must | A09 | Evaluator retains raw counts, scores, failed cases, deviations, and limitations. |
| NFR01–NFR02 | Must | A01 | Policy and execution enforce network scope and permitted interactions. |
| NFR03 | Must | A01, A02 | Controller, explorer, and supervisor own coordinated resource and execution budgets. |
| NFR04 | Must | A04, A07 | Browser adapter supplies fresh contexts across discovery, reproduction, and repeated verification. |
| NFR05 | Must | A05 | Evidence and report exports enforce redaction. |
| NFR06 | Must | A05, A06 | Record validation, rendering, and templates safely handle site-derived values. |
| NFR07 | Must | A03, A07 | Detectors use stable rules and verification preserves actual divergences. |
| NFR08 | Must | A07 | Execution and verification maintain infrastructure failure as its own outcome. |
| NFR09 | Must | A05, A06, A07 | Evidence records preserve identity, test, variant, and attempt traceability. |
| NFR10 | Must | A10 | Packaging and release docs provide repeatable setup and execution. |
| NFR11 | Must | A08, A10 | Workflow and templates run without mandatory paid runtime AI. |
| NFR12 | Must | A01, A08 | Policy, execution, and CLI surface actionable validation and failure reasons. |
| NFR13–NFR15 | Must | A10 | Test harness, release review, and evidence own core automated checks, dependency licensing, and operational measurements. |
| NFR16 | Must | A08, A10 | CLI and release package deliver the documented local workflow and outputs. |
| NFR17 | Should | A10 | Modular boundaries support maintainability. |
| NFR18 | Should | A08 | Responsive and accessible UI acceptance applies if delivered. |
| BL01–BL05 | Must | A09 | Fixture host and evaluator own defective, corrected, and clean states, answer separation, and reserved holdout. |
| BL06 | Must | A07, A09 | Verification and evaluator exercise and record all eight negative challenges. |
| BL07 | Must | A09, A10 | Evaluator and release instructions provide repeatable local execution. |
| BL08 | Must | A09 | Evaluator records benchmark and manifest versions, configuration, and applicable checksums. |

### Overlaps and decisions still open

| Overlap or ambiguity | Planning disposition |
| --- | --- |
| FR02/FR06, NFR01/NFR02 and A01 | Use shared policy and boundary scenarios. Check pre-traffic rejection, destination enforcement, and prohibited interactions as distinct observations. A local address or an HTTP method alone cannot establish authorization or safety. Resolve supported setup and enforcement in BB-02-003. |
| FR05, FR08, NFR03 and A01/A02 | One budget owner coordinates workflow limits and supervisory enforcement. Page, depth, and discovery duration are provisional defaults. Request, resource, cleanup, and cancellation limits need definitions under UR-05. |
| FR12/FR14/FR15, FR35–FR40, NFR04/NFR07/NFR08 | Fresh contexts serve both reproduction and verification. Keep first observations, confirmation, execution results, and pair outcomes distinguishable. Readiness and the initialization observation window still need decisions. Close UR-03 and UR-05 before implementation. |
| FR17–FR26, FR31–FR33, FR41–FR42, NFR05/NFR06/NFR09 | Use a single traceable record and safe projection. Confirmed reports and verified pairs have different evidence obligations. Screenshots are optional unless uniquely required to substantiate an observation. Settle missing and conditional scoring under UR-04 before protocol freeze. |
| FR43–FR50, NFR10–NFR18 and BL01–BL08 | CLI and 18 cases are the minimum. The web interface and 30 cases are conditional, with a separately proposed holdout subset and no approved change to eligibility. Organize test, benchmark, and release evidence around existing A08–A10 criteria. Keep the focused Codex comparison in scope. |

Technology-sensitive requirements are scope and budgets (FR02/FR05/FR06, NFR01–NFR04), category observability (FR09–FR11), typed and safe evidence exchange (FR17–FR26, NFR05/NFR06/NFR09), identical executable verification (FR28–FR42), local reproducibility and licensing (NFR10/NFR11/NFR14/NFR16), and evaluator separation (BL04/BL05). No requirement amendment is proposed. [Requirements](REQUIREMENTS.md) · [Formal review findings](../evidence/01-understand/task-01-010A.md)

## Execution environment recovery

BB-02-003C proposes feasibility work on a prepared Linux system under the approved controller and supervised-worker split. WSL2 is a fallback that needs separate validation of its integration boundaries. The proposed network and process adapter has no effect on the conditionally approved browser, benchmark or release decisions until the operator reviews evidence and approves any changes. Running a representative ordinary app outside the worker boundary is a required part of the product applicability check. [Recovery evaluation](../evidence/02-plan/task-02-003C.md)
