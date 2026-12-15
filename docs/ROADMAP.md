# Project roadmap

Stage 00, Project Initialization, prepares repository governance and evidence tracking. The official lifecycle starts with Understand. Stage outcomes below are working descriptions for the proposed project.

| Stage | Branch | Intended outcome |
| --- | --- | --- |
| 01 · Understand | `stage/01-understand` | Validate the problem, users, scope, and success criteria. |
| 02 · Plan | `stage/02-plan` | Propose the architecture, implementation plan, and validation approach for approval. |
| 03 · Build | `stage/03-build` | Implement the approved scope and capture development evidence. |
| 04 · Test | `stage/04-test` | Evaluate behavior on authorized targets and record observed results. |
| 05 · Review | `stage/05-review` | Review implementation, evidence, and remaining findings. |
| 06 · Document | `stage/06-document` | Prepare project and submission documentation from verified results. |
| 07 · Ship | `stage/07-ship` | Complete the approved release and submission steps. |
| 08 · Automate | `stage/08-automate` | Establish approved repeatable workflows and validate their operation. |

## Stage workflow

1. Start a dedicated Codex session and ChatGPT chat for the stage. Review the status, decision log, and prior handoff.
2. Confirm the latest approved `main` and branch from it using the assigned stage branch name.
3. Work within the stage scope. Make meaningful incremental commits when authorized and record evidence and significant decisions.
4. Run stage-appropriate validation. Record actual results, limitations, and remaining work in the stage handoff under `docs/handoffs/`.
5. Open a stage pull request when authorized. Merge it only after validation and explicit user approval. Start the next stage from the resulting approved `main`.

The workshop date was 28 November 2026. The expected submission deadline is 28 December 2026, with an internal target of 27 December 2026.

## Proposed checkpoints · 14 December reforecast

The [historical December schedule](research/VIABILITY_ASSESSMENT.md#proposed-remaining-schedule) and its capacity assumptions remain in the record. BB-02-007 supersedes those assumptions for this **Proposed** reforecast, pending operator confirmation. The official deadline and runnable release eligibility are unverified. Protect 27 December for submission and 14 hours for contingency. These checkpoints apply only to a timely approved environment and confirmed capacity. No stage is activated here.

| December window | Conditional checkpoint |
| --- | --- |
| 15–16 | Confirm capacity and environment by 15 December. Complete audit, required security evidence, decisions, review and approved Plan closure before Build. |
| 17–21 | Build only after authorized Stage 03 entry. Target L01/L01-C by 18 December. Escalate if no slice by end 19 December. Complete the common workflow and minimum BugLab before Build closure. |
| 22–23 | Test frozen approved scope and evaluate benchmark, negative challenges, first holdout and focused comparison. |
| 24 | Review actual evidence, traceability and eligibility readiness. |
| 24–25 | Document after Review closes. |
| 25–26 | Ship after Document closes and the supported release and eligibility gates pass. |
| 26 | Automate only after Ship closes. |
| 27 | Authorized submission and final checks. No implementation allocation. |

Book independent review and explicit approval windows for every transition. A missed dependency shifts the proposed dates and triggers reforecast. UR-03 and UR-04 are resolved at the design level. UR-01, UR-02 and UR-05 remain open, Plan closure is blocked, and BB-02-003B remains unauthorized. [Operator dispositions](DECISION_LOG.md#bb-02-008c-operator-dispositions) [Critical path and capacity](IMPLEMENTATION_PLAN.md) · [Conditional release strategy](RELEASE_STRATEGY.md)
