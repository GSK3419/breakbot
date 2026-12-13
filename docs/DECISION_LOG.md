# Decision log

Record significant decisions with a date, status, rationale, and approval reference. Use **Proposed** while a decision is under consideration and **Approved** once the user or an explicit user instruction establishes it. Preserve the decision history when an entry changes or is superseded.

| Date | Decision | Status | Rationale and approval reference |
| --- | --- | --- | --- |
| 2026-12-05 | Stage 00 precedes the eight official stages. Each official stage uses a dedicated Codex session, ChatGPT chat, and branch based on the latest approved `main`. | Approved | User's Task 00-001 instructions establish the lifecycle and branch workflow. |
| 2026-12-05 | Validate stage work and obtain explicit user approval before merging its pull request. Obtain user approval before committing or pushing initialization changes. | Approved | User's Task 00-001 instructions define the review requirements. |
| 2026-12-05 | Explore BreakBot as an evidence-driven website QA platform and BugLab as its controlled benchmark. | Proposed | User's Task 00-001 context identifies both as proposals. Scope and success criteria need validation during Understand. |
| 2026-12-05 | Use per-stage evidence directories and record session usage in the model-usage CSV. | Approved | User's Task 00-001 instructions specify the evidence structure and CSV fields. |
| 2026-12-05 | Integrate the Stage 00 governance foundation into `main` after final verification. Begin Understand separately after initialization. | Approved | User's Task 00-002 approval authorizes the specified commit and push subject to successful validation. The user reports that the Master Discovery review recommended finalization. |
| 2026-12-05 | Activate Stage 01 and create `stage/01-understand` from approved `main` commit `5faeda651990dc87a5f849caa8102199612c9bdc`. | Approved | The operator explicitly authorized activation and local branch creation in BB-01-002 and reported the Stage 01 coordination chat's acceptance of BB-01-001 with non-blocking warnings. See the [activation evidence](../evidence/01-understand/task-01-002.md). |
| 2026-12-05 | Continue investigating BreakBot. | Approved | BB-01-003 permits continued investigation based on the [secondary evidence](research/PROBLEM_VALIDATION.md). |
| 2026-12-05 | Select the primary target audience. | Deferred | BB-01-003 leaves selection open. Solo developers and small teams remain a recommendation for further study. |
| 2026-12-05 | Explore AI-assisted development as a primary use case. | Proposed | BB-01-003 retains it as a candidate use case. |
| 2026-12-05 | Prioritize evidence-backed discovery and regression verification for investigation. | Proposed | BB-01-003 provisionally approves this research priority. Product scope and capability claims remain open. |
| 2026-12-05 | Avoid claims of comprehensive autonomous QA. | Approved | BB-01-003 limits the proposed product to objective checks or behavior evaluated against explicit expectations. |
| 2026-12-05 | Adopt the refined working problem definition. | Approved | BB-01-003 approves the problem statement in the [project brief](PROJECT_BRIEF.md). |
| 2026-12-05 | Select architecture and technologies. | Deferred | BB-01-003 leaves these decisions to Plan and its approval process. |
| 2026-12-05 | Make claims of market demand or competitive originality. | Deferred | BB-01-003 identifies both as unvalidated. |
| 2026-12-05 | Defer independent user interviews and disclose the research limitations. | Approved | BB-01-003 approves the deferral. The [user research](research/USER_RESEARCH.md) records the resulting limits. |
| 2026-12-13 | Continue investigating BreakBot after competitor review. | Approved | The operator reaffirmed investigation in BB-01-004. See the [alternatives](research/COMPETITOR_ANALYSIS.md#strategic-alternatives). |
| 2026-12-13 | Reject claims that broad autonomous website QA is unique. | Approved | BB-01-004 found documented workflow overlap across several products. |
| 2026-12-13 | Investigate an evidence-first defect-to-regression engine. | Proposed | BB-01-004 provisionally approves this product direction for investigation. Product approval remains open. |
| 2026-12-13 | Investigate defect-specific regression verification. | Proposed | BB-01-004 provisionally approves same-test failure for the intended reason, corrected passing behavior, and execution evidence as a principle subject to feasibility and requirements approval. |
| 2026-12-13 | Investigate BugLab as a supporting benchmark. | Proposed | BB-01-004 provisionally approves evaluating known defects, corrected variants, and clean controls. |
| 2026-12-13 | Reuse mature testing infrastructure where appropriate. | Approved | BB-01-004 establishes the reuse principle. Tool selection remains open. |
| 2026-12-13 | Select the primary target audience. | Deferred | BB-01-004 reaffirms that the primary audience is undecided. |
| 2026-12-13 | Focus feasibility research on objectively detectable defects. | Approved | BB-01-004 prioritizes candidate checks for research. MVP requirements remain open. |
| 2026-12-13 | Make claims of competitive superiority. | Deferred | BB-01-004 documents overlap. Comparative performance remains unmeasured. |
| 2026-12-13 | Adopt a compressed delivery schedule. | Proposed | BB-01-004 records operator approval to refer the [proposal](../PROJECT_STATUS.md#schedule-escalation) to Master Discovery. Schedule approval remains pending. |
