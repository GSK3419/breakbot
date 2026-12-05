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
