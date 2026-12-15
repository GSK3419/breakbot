# BreakBot data contracts and CLI specification

**Platform-independent design frozen · BB-02-008C · 14 December 2026.** BB-02-004/2 approves the nine record types, shared report semantics, evaluator-owned occurrence keys, stable slots, artifact integrity, partial publication, and the six CLI operations and terminal codes. UR-03 is resolved at the design level. UR-05 remains open and blocks Stage 03. [Operator approval](DECISION_LOG.md#bb-02-008c-operator-dispositions) · [Requirements](REQUIREMENTS.md)

**Workbench applicability.** The frozen material below preserves the original contract and its historical gate language. For `BB-RW-APPROVED-2026-12-15-v1`, apply approved [C-015-1](proposals/bb-02-015-workbench-architecture.md#frozen-contracts-and-approvals) to scan and verify inputs. The workbench admits reviewed fixture and variant references under explicit grants. Keep the remaining frozen contract and use the [workbench gate sequence](handoffs/02-plan-build-handoff.md#starting-context-and-gate-owners) for entry and execution. Historical UR-05 remains open under the original baseline.

## Record model

Each exported record has a kind, a declared schema version and a stable opaque ID. Use positive integer schema versions per record kind, starting at 1 after approval. Readers validate the version and required fields before use and surface unsupported versions explicitly. Stable references use kind plus ID. IDs are assigned by the trusted controller and never derived from a page-provided title, URL, locator, or file name. Imported records and references are untrusted until validated. All timestamps record UTC; elapsed durations use a monotonic measurement. A run captures effective versions and configuration references so a later reader can interpret its outcomes.

| Record | Required fields and relationships |
| --- | --- |
| Run | ID, operation, start time, end time or current state, outcome and reason when terminal, effective configuration reference, applicable target and variant references, tool/browser/environment versions, and result references. Discovery keeps visited, skipped, and failed page counts and corresponding dispositions with reasons, including partial coverage. |
| Target and variant | Opaque target ID, declared URL for internal reference, authorization reference, variant ID and recorded version identity, declared role when paired, and relevant readiness expectations by reference. Export a safe source location and the variant identity. Granting or proving authorization is a separate policy operation. A source URL, role label, or imported record grants no authority. |
| Finding | ID, `DEF01`, `DEF02` or `DEF03`, safe source URL and relevant element or exception identity, expected and observed behavior, observation time, environment and configuration reference, reproducibility state, ordered reproduction instructions and outcome, supporting evidence references, and linked tests and verification results where available. Category evidence includes destination/status/redirect history for links, selected image resource and load/decode evidence for images, or relevant exception identity, stack when available, and timing for startup exceptions. |
| Observation and reproduction | Observation ID, source run and target, category, relevant coverage and timing, observed signature or reason, evidence references, and outcome. Reproduction records reference the observation and actual fresh-context attempt, outcome, equivalent conditions and reason. A positive observation remains a candidate until the independent reproduction establishes the same supported defect. |
| Evidence and artifact | Evidence ID, owner kind and ID, evidence kind, capture or write time, availability, applicability, and artifact reference if available. Finalized artifact entries bind logical ID, media type, byte count, digest and safe relative path. Store an explicit reason for omitted, redacted, unavailable, invalid, or inapplicable evidence. |
| Generated test | ID, finding ID, template identity and version, declared inputs, expected healthy assertion identity, intended failure signature reference, and executable source artifact with digest of the exact bytes. The finding and test link in both directions. Generated code uses trusted templates. Site-derived values stay inert data and never determine executable instructions or target authority. |
| Test attempt | Attempt ID, run ID, designated test ID, pair slot reference when paired, actual source digest and variant ID/version when observed, effective configuration, actual timing, fresh-context identity when created, readiness and coverage, terminal result and reason, intended assertion and actual result where observed, and evidence references. Preserve unsuccessful and interrupted attempts. Record never-started dispositions on schedule slots. |
| Verification pair | Pair ID, test and finding IDs, declared defective and corrected variant identities, protocol and configuration references, frozen slots and versioned side summaries, pair outcome and reasons, source digest comparison, and mandatory evidence references. Keep slot, attempt, repeat aggregate and pair disposition distinct. |
| Export manifest | Versioned manifest ID, associated run and applicable finding, test and pair IDs, human- and machine-readable report references, artifact entries and finalization state. Both views resolve to the same findings and outcomes. An interrupted export may expose validated partial records with clear status. Publish a completion marker only after all required export validation passes. |

The pair record refers to the designated unchanged test bytes. It binds authorization, variants and effective run configuration separately from those bytes. A verified claim requires the intended defective failure, a healthy corrected pass, the applicable repeat protocol, matching source checksums, valid configuration and readiness, and complete mandatory evidence. Evidence required for verification cannot be substituted with an omission reason. The detailed execution precedence, outcome vocabulary and repeat aggregation are approved design under UR-03. Reports preserve approved concepts for detected, reproduced, generated, validated failure, verified, not verified, incomplete, inconclusive and invalid. [Report requirements](REQUIREMENTS.md#report-requirements) · [Verification status semantics](REQUIREMENTS.md#verification-status-semantics) · [Proposed attempt and pair semantics](REGRESSION_SEMANTICS.md)

## Validation, safe output and failures

Validate required fields, version, ID uniqueness, reference ownership and required relationships when reading input or finalizing an export. Do not publish a missing or dangling reference as a valid artifact. When the run or export is partial, preserve the completed observations and identify unavailable records with reason and applicable phase. An interrupted export can be superseded by a later validated export referencing the same retained run. It cannot imply that missing attempts happened.

JSON and Markdown render from the same validated projection. Preserve the minimum required case information while redacting sensitive URL components, request data, exception text, artifacts and paths where applicable. A redacted source location is for review and supplies no runnable target or selector authority. Retain the internal authorized reference separately. Represent missing required details explicitly. Use a trusted JSON serializer and Markdown-safe text and link rendering. Reject unsafe relative references before publication, and omit raw HTML rendering, credentials, raw session data, and secrets. Raw local diagnostics remain outside shared exports. [Security design](SECURITY_DESIGN.md#generated-tests-and-evidence)

Both report views require an explicit verification disposition even before testing, applicable limitations and missing-field reasons. Product observations supply redaction-safe category, source, occurrence and signature evidence references. Benchmark occurrence keys and adjudication stay in the evaluator. [Evaluator matching](EVALUATION_SPECIFICATION.md#evaluator-occurrence-and-binary-slot-identity)

### Artifact validation and finalization

- Bind each finalized artifact ID to its owner, media type, exact byte count, normalized relative path beneath the export root and lowercase 64-hex SHA-256 digest over actual published bytes. Keep the original executable test digest distinct from any redacted projection. Validate the designated and actual executed source bytes and artifacts relied upon for mandatory verification.
- Reject absolute, drive-qualified, escaping or ambiguous paths, including alias or link resolution outside the root. Check kind, version, uniqueness, ownership, reference scope, content type, bytes and digest at consumption or publication. A mismatch invalidates the artifact and dependent claims. Preserve a safe validation reason.
- Stage writes and publish the completion marker after validating all required files and relationships for the declared export. An interrupted export retains independently validated partial records, identifies unfinished or missing items, and has no completion marker. Later exports preserve earlier provenance. A finalized export of a complete description of an incomplete source run does not change that run's state.
- Distinguish **missing** evidence with reason, **invalid** evidence with validation failure, **inapplicable** evidence with a rule and rationale, and **unassessed** evidence with an evaluator assessment state. **Nonexecution** belongs to the schedule slot. **Incomplete finalization** belongs to publication. Missing or invalid mandatory evidence precludes Verified.

### Scheduled slots and actual attempts

Freeze the designated primary test ID and digest, pair ID, protocol version and slots before execution. The slot key is `(pair ID, side, ordinal)`. Side is defective or corrected and ordinal starts at one. Each slot carries the expected variant ID/version, or explicit missing-variant reason when that input never existed. Three slots per side are conditionally approved subject to runtime validation. Keep both schedules when either variant is unavailable. At sealing every slot has one actual terminal attempt or an explicit nonexecution reason. A started cancellation has an actual attempt record. An unresolved slot in a snapshot declares its state and prevents completion.

An actual paired attempt binds back to its slot, run and test. Check actual variant and source digest against the designated values whenever observed and require both for a conclusive assertion. Reject duplicate keys, reused attempt IDs, dangling or mismatched references, variant substitution and conflicting digests. An interruption before provenance or assertion collection preserves the actual stop and missing facts without fabricating execution metadata. Preserve first attempts. Diagnostic reruns have distinct IDs and a separate schedule, and cannot replace a frozen slot result. Side summaries and pair outcomes use the slot ledger and [approved precedence](REGRESSION_SEMANTICS.md#repeats-and-pair-dispositions).

<a id="proposed-cli-operations"></a>

## Approved CLI operations

The six operation names and logical behavior below are approved and frozen at the design level. They specify behavior without fixing operating-system flags, invocation paths or worker transport. Operator-supplied authorization references go through preflight for any operation that can contact a website. Missing scope, unresolved authority, or unavailable enforcement prevents target traffic. Informational and evidence-only operations do not revisit targets.

| Operation | Logical inputs | Observable output |
| --- | --- | --- |
| `scan` | Declared target URL or reference, explicit authorization, effective bounds and output selection. FR08 user overrides are conditional. | Run ID, coverage, outcome, candidate and reproduced-findings summary, and validated report and artifact references. Reject invalid preflight. If FR46 is allocated, send CLI progress to the diagnostic channel. |
| `report` | Existing run ID, optional finding selection, JSON or Markdown presentation | Matching report data, including actual reproduction, generation and verification statuses and missing-field reasons. Display never executes a test. |
| `generate` | Reproduced eligible finding ID and output selection | Generated test ID, source artifact, digest, declared inputs and finding reference. Explain ineligibility or unavailable evidence without generating an unsupported claim. |
| `verify` | Existing test ID, explicit variant references with independent authorization for any attempted side, and applicable verification configuration. A permitted single-side evaluation records the missing counterpart explicitly. | Pair ID, scheduled slots, actual attempts, pair disposition and evidence references. Preserve unmatched work as incomplete. Verification never changes source bytes to match a new variant. |
| `export` | Existing run or pair reference, output selection and requested public formats | Validated evidence manifest and artifact references, with completed, partial or failed publication outcome. Selectively omit sensitive artifacts with reason. |
| `help` | Optional operation name | Inputs, outputs and constraints for the selected operation. No target access. |

<a id="proposed-process-exit-codes"></a>

### Approved process exit codes

For all six operations, a handled terminal result in machine mode emits one versioned stdout record with operation, process status, exit code, domain status or explicit absence, safe reason and validated artifact references. Human mode uses stdout for results and requested content. Stderr carries safe errors, recovery advice and diagnostics, plus progress if FR46 is allocated. If mode selection is unparseable, send safe usage to stderr. A forced termination can leave the streams incomplete. Use actual supervisor and retained-record evidence for its disposition.

| Code | Process status | Terminal rule |
| --- | --- | --- |
| 0 | Completed | The requested action completed, including scans with findings, conclusive Not verified pairs and completed reports/exports of an honestly recorded adverse source result. |
| 2 | Invalid input | Invalid invocation, unsupported configuration, unknown requested ID or ineligible input such as a valid finding without independent reproduction. |
| 3 | Policy rejected | Authorization missing or denied, scope disallowed, mandatory enforcement unavailable at admission, or disqualifying policy violation. |
| 4 | Execution failed | Infrastructure, hard resource, unexpected execution or I/O failure prevents the requested action. |
| 5 | Incomplete | Cancellation, nonexecution, unfinished requested work or inconclusive execution without a more specific failure. Reaching a declared scan bound can yield code 0 if the specified bounded report completes with limited coverage disclosed. |
| 6 | Invalid record | Invalid, unsupported or inconsistent required record, unsafe stored reference, changed test bytes, invalid digest or broken required provenance. |

Reject invalid invocation before evaluation. A disqualifying policy incident overrides required record invalidity for the process code. Required record invalidity overrides ordinary completion, execution failure or incompleteness. Otherwise use the first causal terminal stop and attempt ordering for ties. Inconclusive execution without a specific infrastructure or other code uses 5. A consuming operation can read a trustworthy record whose recorded domain verdict is Invalid. Code 6 applies when the required record itself fails validation.

| Operation | Code 0 and domain status | Other codes and artifact availability |
| --- | --- | --- |
| `scan` | Completed scan status with actual findings and coverage. Requested validated artifacts are referenced. | 2/3 input or policy, 4 execution failure, 5 interruption or incomplete required work, 6 required record invalidity. Preserve validated partial records. |
| `report` | Completed read with recorded source disposition. Human mode prints the selected view, machine mode includes it in the result. | 2 invalid selector, 4 read/output failure, 5 interruption, 6 invalid required record. No new execution artifact. |
| `generate` | Generated with validated source artifact and digest. | 2 invalid or ineligible input, 4 generation/I/O failure, 5 interruption, 6 invalid provenance. No executable reference until validated. |
| `verify` | Verified or conclusive Not verified, with pair and actual attempt refs. | 2 invalid invocation, 3 policy, 4 infrastructure or resource failure, 5 incomplete/inconclusive without a more specific failure, 6 invalid integrity. Preserve actual pair status and validated partial records. |
| `export` | Completed publication with finalized manifest and actual source domain status. | 2 invalid selection/destination, 4 publication I/O failure, 5 unfinished or cancelled publication, 6 invalid required record. No completion marker for unfinished output. |
| `help` | Completed usage result with no domain outcome or artifacts. | 2 unknown operation or malformed invocation, 4 output failure, 5 handled interruption. |

Synthetic examples include a scan with a reproduced 404 returning 0 with findings, a valid defective pass and corrected assertion failure returning 0 with Not verified, a corrected service failure returning 4 with Incomplete, cancellation returning 5 with Incomplete and changed test bytes returning 6 with Invalid. An export of a valid Not verified pair returns 0 with a finalized manifest and retains the recorded pair result.

**Contract freeze boundary.** The approved record relationships, validation, evaluator ownership, slot and artifact rules, CLI operations and codes 0/2/3/4/5/6 are frozen as platform-independent design. Preserve separate process and domain outcomes. A code 0 alone provides no Verified evidence. Exact production schemas, migration, invocation syntax, retention, and implementation and acceptance remain pending. Platform-specific authorization, enforcement, endpoint profiles, transport, resources and teardown remain gated by UR-05. The repeat count is subject to runtime validation and final evaluation-run freeze remains separate.

## Requirement trace and pending decisions

| Focus | Requirement references | Future acceptance work |
| --- | --- | --- |
| Authorized initiation and bounded results | FR01, FR02, FR05, FR06, FR07, FR43, FR44, NFR01, NFR03, NFR12 | A01, A02 and A08 for preflight, denial, limits and partial outcomes. |
| Findings, safe reports and artifacts | FR15–FR20, FR22–FR26, FR45, NFR05, NFR06, NFR09 | A04, A05 and A08 for independent reproduction, aligned reports, redaction and usable exports. |
| Executable tests and paired records | FR28–FR42, NFR04, NFR07, NFR08, NFR09 | A06 and A07 for source integrity, failure reasons, repeats, incomplete pairs and traceable exports. |
| Reproducibility and evaluator separation | FR48–FR50, NFR10, NFR16, BL04, BL07, BL08 | A09 and A10 for evaluator isolation, reproducible configuration and clean setup. |

BB-02-006 owns detailed requirement-to-test traceability. FR08 user limit overrides and FR46 CLI progress retain Should priority and remain unallocated. Effective limit enforcement, actionable diagnostics and terminal reports remain core. Exact production schemas, migration, invocation syntax and retention policy remain pending. Authorization proof, endpoint profiles, worker transport, hard limits, cancellation and teardown mechanisms, and platform installation remain gated by UR-05 and later approvals. [Evaluation methodology](research/EVALUATION_METHODOLOGY.md)
