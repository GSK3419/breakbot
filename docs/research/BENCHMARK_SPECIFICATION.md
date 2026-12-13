# BugLab benchmark specification

BB-01-006 specifies BugLab as the primary controlled benchmark for BreakBot. The benchmark will measure detection, reproduction, evidence quality, regression validity, and operational behavior using known local cases. Implementation and execution are future work. BB-01-007 approved the three [defect categories](../REQUIREMENTS.md#supported-defect-definitions). BB-01-008 activated the 18-case minimum planning baseline and retained 30 cases as a conditional enhancement. Apply the [evaluation methodology](EVALUATION_METHODOLOGY.md).

## Target and fallback

| Scope | Development defects | Reserved holdout defects | Clean controls | Total benchmark cases | Additional corrected variants |
| --- | ---: | ---: | ---: | ---: | ---: |
| Provisional target per category | 4 | 2 | 4 | 10 | 6 |
| Provisional target across three categories | 12 | 6 | 12 | **30** | **18** |
| Proposed fallback partition per category | 3 | 1 | 2 | 6 | 4 |
| Approved fallback across three categories, using the proposed partition | 9 | 3 | 6 | **18** | **12** |

The target contains 18 seeded defects and 12 clean controls. The fallback contains 12 seeded defects and six clean controls. Each seeded defect has one corresponding corrected variant. Corrected variants are additional fixture states outside the 30-case and 18-case totals. The eight negative challenges are separate from both totals and the ordinary detection confusion matrix.

The proposed fallback uses the first three development cases and one reserved holdout per category, plus the controls selected below. Freeze the actual subset and obtain approval of any eligibility change before final evaluation. Record why the fallback was selected.

## Candidate seeded defects

Each row describes a future case. The corrected variant preserves a meaningful target and removes the specific behavior under evaluation. A correction may legitimately change the target URL or selected image resource. The paired test must re-resolve the matching source element when appropriate.

| ID | Partition | Candidate defective behavior | Expected corrected behavior |
| --- | --- | --- | --- |
| L01 | Development | An internal anchor resolves to HTTP 404. | The intended route returns a successful document. |
| L02 | Development | An incorrect relative internal href resolves to a missing destination returning HTTP 404. A reachable HTTP 200 destination with the wrong content is outside DEF01 and L02 eligibility. | The corrected relative link resolves to the declared available destination and valid navigation succeeds. |
| L03 | Development | An internal link on a nested page points to a missing destination. | The anchor remains discoverable on the nested page and navigation succeeds. |
| L04 | Development | An internal redirect chain terminates at a missing page. | The chain terminates at a valid in-scope destination. |
| L05 | Reserved holdout A | Link case reserved. | Prepared with the holdout fixture. |
| L06 | Reserved holdout B | Link case reserved. | Prepared with the holdout fixture. |
| I01 | Development | An ordinary image selects a missing resource. | The selected resource returns successfully and decodes. |
| I02 | Development | The selected resource responds but contains invalid image data. | The response supplies valid decodable image data. |
| I03 | Development | A relative image path resolves incorrectly. | The relative path selects the intended decodable resource. |
| I04 | Development | A responsive image selects a failed resource under a frozen viewport and density. | The selected resource loads and decodes under the same settings. |
| I05 | Reserved holdout A | Image case reserved. | Prepared with the holdout fixture. |
| I06 | Reserved holdout B | Image case reserved. | Prepared with the holdout fixture. |
| J01 | Development | An uncaught startup exception interrupts normal initialization. | Initialization reaches the declared healthy state without the exception. |
| J02 | Development | A missing variable causes an uncaught exception during initialization. | The declared initialization state is reached without the exception. |
| J03 | Development | Invalid object access causes an uncaught initialization exception. | The expected object state is handled and initialization succeeds. |
| J04 | Development | A loaded script throws during initialization. | The script completes initialization without the targeted exception. |
| J05 | Reserved holdout A | Exception case reserved. | Prepared with the holdout fixture. |
| J06 | Reserved holdout B | Exception case reserved. | Prepared with the holdout fixture. |

Keep exact holdout implementations unspecified until benchmark preparation. Freeze the supported detector scope and exclude out-of-scope cases only by approved pre-run eligibility rules. In addition to each passing regression execution, the evaluator checks that the corrected variant lacks the targeted defect and demonstrates the expected healthy behavior.

## Clean controls

Freeze the observation window, route fixtures, viewport and device density where relevant, and any required interactions. A valid control should complete the stated healthy behavior within those conditions without incorrect findings.

| Category | Control | Healthy observation | Proposed fallback |
| --- | --- | --- | --- |
| Link | Valid link | Same-origin destination returns the intended document. | |
| Link | Valid relative link | Resolution against the declared nested source route returns the intended document. | Yes |
| Link | Successful redirect | The permitted redirect chain reaches the expected in-scope destination. | Yes |
| Link | Valid fragment navigation | The target exists in the expected document and the same-document behavior works. | |
| Image | Valid image | Successful resource response and decode under normal observation. | |
| Image | Delayed image | Resource completes and decodes within the frozen allowance. | Yes |
| Image | Valid responsive image | Correct selected resource loads for the frozen viewport and density. | |
| Image | Valid lazy-loaded image | Declared scroll or visibility trigger is applied and the resource decodes within the post-trigger bound. | Yes |
| JavaScript | Healthy initialization | The declared readiness signal is present and no relevant uncaught exception occurs. | |
| JavaScript | Informational console output | Console information accompanies normal readiness. | Yes |
| JavaScript | Handled exception | Local handling succeeds, normal readiness is reached, and no uncaught exception is reported. | Yes |
| JavaScript | Healthy delayed initialization | Readiness occurs within the frozen delay allowance without a relevant uncaught exception. | |

## Negative verification challenges

These are planned integrity tests and have no BB-01-006 execution results. BB-01-005A observed related stopped-server, missing-anchor, and pending-resource scenarios. Those historical observations do not count as completion of this suite. [Spike evidence](../../evidence/01-understand/task-01-005A.md)

| ID | Challenge | Expected classification |
| --- | --- | --- |
| N01 | Server unavailable during an attempted execution | Infrastructure failure |
| N02 | Expected element missing | Unexpected assertion failure |
| N03 | Observation timeout | Inconclusive |
| N04 | Corrected variant unavailable after intended defective failure | Verification incomplete |
| N05 | Test source changes between paired runs | Invalid verification |
| N06 | Defective variant unexpectedly passes | Intended failure not validated |
| N07 | Corrected variant still fails | Regression not verified |
| N08 | Repeated outcomes disagree | Intermittent or inconclusive |

N01 classifies an execution failure. N04 classifies the overall verification state when the corrected side cannot be evaluated. Record both levels when applicable. Evaluate and report all eight challenges separately from detection metrics.

## Benchmark integrity

The evaluator's proposed manifest records case identifier, defect category, normalized source location, element or exception identity, expected defect, expected failure signature, corrected-variant reference, eligibility and rationale, development or holdout partition, and expected healthy behavior. Also record any case-specific observation conditions and the fixture revision. Clean controls have explicit healthy expectations.

The evaluator can access the manifest. Detection and test generation receive authorized targets and their own observed evidence. Keep benchmark answers, fixture IDs mapped to expected failures, and evaluator-only records out of their inputs and rules. The evaluator should verify that no benchmark-specific defect location or answer is hard-coded in the detection logic.

Freeze the manifest, fixture version, detector version, scoring and matching rules, configuration, eligibility, thresholds, and comparative selection and budget before final execution. Record commit identifiers and checksums where applicable. Perform a preflight of the fixture states, permissions, and environment under the frozen conditions. Separate development from the reserved holdout. Preserve initial holdout results, and label later results after tuning as **post-tuning**. This solo project can reserve holdout cases, with independent blinding unavailable.
