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
