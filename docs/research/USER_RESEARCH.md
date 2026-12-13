# User research

On 5 December 2026, the Stage 01 ChatGPT coordination chat synthesized secondary research. The operator provisionally approved the findings for further investigation. The five candidate personas below are research-informed hypotheses. BreakBot has no interviewed or observed customer profiles. The [problem validation](PROBLEM_VALIDATION.md#source-register) links the sources cited here.

| Decision or input | Status |
| --- | --- |
| Founder experience | Not provided |
| Primary target audience | Undecided |
| Independent user interviews | Deferred |
| Secondary findings | Provisionally approved for continued investigation |
| Solo developers and small teams | Earlier recommendation for prioritization, pending a decision |
| AI-assisted development | Candidate use case. Its priority remains open, and no exclusive market was approved. |

## P01 · Solo web developers

- **Goals** — Ship changes confidently and spend less time on repetitive release checks.
- **Potential pain points** — Limited time for manual exploration, reproducing issues alone, and maintaining a test suite.
- **Plausible workflow** — Manually smoke-test a preview, run a few scripted checks, fix issues, and add targeted tests as time permits.
- **Potential value** — Surface reproducible findings and supply evidence and regression-test drafts for review.
- **Adoption barriers** — Setup, budget, the overhead of reviewing noisy findings, and maintaining generated tests.
- **Evidence limitations** — General testing and time-constraint studies (S01–S03) do not establish solo developers' practices or willingness to adopt.
- **Open questions** — Which checks are skipped most often? How much setup and recurring triage is acceptable?

## P02 · AI-assisted web developers

- **Goals** — Verify behavior after rapid AI-assisted changes and catch regressions early.
- **Potential pain points** — Rapid iterations may leave less time for review, and a developer may need to translate findings into reproducible steps.
- **Plausible workflow** — Iterate with a coding assistant, review a preview, run or generate browser tests, and investigate unexpected behavior.
- **Potential value** — Provide repeatable checks and evidence that a developer can review before accepting changes.
- **Adoption barriers** — Existing agent capabilities, duplicated checks, uncertain test quality, and permissions for previews and test data.
- **Evidence limitations** — DORA (S07, S08) covers software delivery and organizational practices. It does not establish a defect rate for AI-assisted sites or demand from this segment.
- **Open questions** — Where do existing assistant and test workflows fall short? Would developers use a separate workflow during iteration?

## P03 · Small software development teams

- **Goals** — Release reliably, share triage work, and maintain useful coverage with limited time.
- **Potential pain points** — Competing priorities, inconsistent environments, and issues handed off without enough reproduction detail.
- **Plausible workflow** — Run CI smoke or regression tests, explore staging before release, and track defects in a shared issue system.
- **Potential value** — Standardize evidence and produce reviewable regression tests for defects found outside the scripted paths.
- **Adoption barriers** — CI and issue-tracker fit, ownership of findings, setup time, and alert noise.
- **Evidence limitations** — S03 documents broad resource constraints and S05 documents reporting gaps. Neither isolates the proposed team size or market.
- **Open questions** — Who would own findings? Which handoffs consume the most time, and how much additional review can teams absorb?

## P04 · Web development agencies

- **Goals** — Deliver reliable client sites across projects and substantiate defect reports and fixes.
- **Potential pain points** — Repeated cross-project QA, inconsistent client environments, and incomplete reports during handoff.
- **Plausible workflow** — Use project checklists, run previews or staging checks, collect screenshots, and hand off fixes through a project tracker.
- **Potential value** — Apply a consistent evidence and regression review process across authorized client projects.
- **Adoption barriers** — Client permission and confidentiality, different stacks and access controls, and the need to tailor reports.
- **Evidence limitations** — S03 and S04–S06 provide general context. Agency practices and client expectations remain unverified.
- **Open questions** — Which clients authorize automated checks? What evidence formats and data-handling terms would support adoption?

## P05 · Professional QA engineers

- **Goals** — Broaden exploratory coverage and preserve dependable reproduction and regression evidence.
- **Potential pain points** — Repetitive exploration, ambiguous reports, and time spent reproducing issues or maintaining flaky tests.
- **Plausible workflow** — Use exploratory charters, browser tools, issue templates, and maintained automated suites.
- **Potential value** — Assist routine, objective checks and evidence capture while QA engineers evaluate findings and test fitness.
- **Adoption barriers** — Existing mature tooling, limited trust in generated tests, and the need for control over coverage, environments, and triage.
- **Evidence limitations** — Reporting studies and tool documentation (S04–S06, S09, S10, S12) establish context. They do not show incremental value for QA professionals.
- **Open questions** — Which objective checks would complement existing coverage? What evidence and test-quality threshold would justify adoption?

## Candidate developer workflow

1. Modify a website.
2. Explore and test it, with or without existing tools.
3. Discover a defect.
4. Collect reproduction evidence.
5. Investigate and correct the defect.
6. Create a regression test.
7. Execute the regression test.

## Proposed BreakBot-assisted workflow

1. Receive an authorized website URL.
2. Perform bounded exploration and objective checks.
3. Collect relevant evidence.
4. Attempt to reproduce the defect.
5. Generate an actionable report.
6. Generate an appropriate regression test where feasible.
7. Verify the test against defective and corrected behavior where available.

Both workflows are conceptual. Implementation and experimental validation have yet to begin. Segment priorities, adoption barriers, and benefits remain open questions.
