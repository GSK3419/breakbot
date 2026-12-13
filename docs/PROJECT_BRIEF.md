# BreakBot project brief

BreakBot is a solo developer's proposal for the Build with Codex One-Month Challenge.

## Approved working problem definition

Developers need a practical way to discover and reproduce common website defects without disproportionate manual exploratory testing, evidence collection and regression test authoring effort.

Solo developers, small development teams and AI-assisted developers are candidate users, but the primary target audience remains undecided.

Existing testing tools provide valuable automation capabilities, but developers may still need to configure checks, interpret findings, assemble reproduction evidence and create tests for newly discovered defects.

## Provisional product direction

BreakBot is a proposed evidence-first website QA engine. It would explore authorized websites within a defined scope, discover objectively detectable defects, capture reproducible technical evidence, and generate executable regression tests where feasible.

The proposal focuses on demonstrating that supported regression tests detect the intended defect and pass after correction. Broader human QA remains necessary. The [competitor analysis](research/COMPETITOR_ANALYSIS.md) explains the documented overlap and the open question of whether clearer evidence would add value.

## Proposed outcomes

- Discover candidate website defects and distinguish confirmed failures from suspicions.
- Capture the steps, conditions, and observations needed to reproduce confirmed failures.
- Generate actionable bug reports and regression tests whose behavior can be verified.
- Use BugLab as a proposed supporting benchmark with known defects, corrected variants, and clean controls. Measure detection accuracy, evidence quality, and regression-test validity under controlled conditions.

## Proposed regression verification principle

A fully verified regression test would fail against defective behavior for the intended reason, pass unchanged against corrected behavior, and have recorded execution evidence for both runs. When corrected behavior is unavailable, the record can identify a reproduced defect. Full test verification remains pending. These principles are subject to feasibility and requirements approval.

## Feasibility research candidates

| Priority | Candidate checks |
| --- | --- |
| Core | Broken internal links, uncaught JavaScript exceptions, and broken image or resource loads. |
| Optional | Horizontal viewport overflow and automated accessibility violations. |
| Deferred | Complex form behavior, subjective visual design, business logic, authentication, and payment flows. |

Feasibility research will assess reliable detection, evidence, and verification for these candidates. MVP requirements await approval. Security vulnerability scanning is outside the proposed initial scope.

## Controlled feasibility

The evidence-first defect-to-regression workflow is technically feasible in the evaluated local environment. The spike demonstrated detection, independent reproduction, template-based test generation, intended-failure validation, and paired regression verification for broken internal links, broken images, and page-initialization JavaScript exceptions. These are provisional MVP candidates. Responsive layout and accessibility checks are deferred from the initial core scope.

The results support continuing toward evaluation methodology. Production readiness, general website coverage, statistical reliability, secure public deployment, and competitive superiority remain unvalidated. Final MVP, audience, architecture, and technology stack remain open. See the [technical feasibility synthesis](research/FEASIBILITY.md) and [risk register](research/RISK_REGISTER.md).

## Questions to resolve

- Which user workflows and defect classes are appropriate for the first evaluation?
- What evidence is sufficient to reproduce a defect and verify a regression test?
- How should the benchmark represent known defects and clean behavior?
- What scope and success criteria are feasible for the submission timeline?

BreakBot and BugLab remain proposed concepts. The primary audience, MVP scope, success criteria, architecture, and technology stack remain undecided. Technical design belongs in Plan and requires user approval for major architecture decisions. See the [problem validation](research/PROBLEM_VALIDATION.md) and [user research](research/USER_RESEARCH.md).
