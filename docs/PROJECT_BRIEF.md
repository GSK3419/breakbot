# BreakBot project brief

BreakBot is a solo developer's proposal for the Build with Codex One-Month Challenge.

## Approved working problem definition

Developers need a practical way to discover and reproduce common website defects without disproportionate manual exploratory testing, evidence collection and regression test authoring effort.

Existing testing tools provide valuable automation capabilities, but developers may still need to configure checks, interpret findings, assemble reproduction evidence and create tests for newly discovered defects.

## Vision, mission, and positioning

**Vision.** Enable developers to discover website defects and turn those discoveries into trustworthy, executable regression tests without disproportionate manual QA effort.

**Mission.** Connect discovery, independent reproduction, technical evidence, regression generation, and verification in an evidence-first website QA workflow.

**Positioning.** BreakBot is an evidence-first website QA tool for AI-assisted developers. The planned workflow discovers supported defects on authorized local websites, independently reproduces them where possible, generates actionable reports, and creates executable regression tests. When defective and corrected versions are available, verification requires the same test to fail for the intended reason before correction and pass afterward, with retained execution evidence supporting the claim.

BreakBot covers defined objective checks and works alongside human QA. Automatic repair, general website correctness judgments, and unrestricted internet scanning are outside its scope. The [competitor analysis](research/COMPETITOR_ANALYSIS.md) documents material overlap. Market demand and competitive superiority remain unvalidated.

## Approved audiences

The **primary audience** is AI-assisted solo web developers who develop and ship applications, use assistants such as Codex, and typically own development, testing, and deployment. They may have no dedicated QA support. Candidate pain points are limited exploration time, difficult reproduction, incomplete bug reports, and gaps in regression coverage. Desired outcomes are objective findings, actionable evidence for developers and coding assistants, reusable tests, and confirmation that a correction addresses the intended defect.

**Secondary audiences** are conventional solo developers and small development teams. Development agencies and professional QA teams are future audiences. Enterprise organizations are outside the initial scope. The operator made this strategic choice based on secondary research and delivery constraints. Direct interviews remain deferred and independent customer validation remains outstanding. The [user research](research/USER_RESEARCH.md) preserves the earlier candidate profiles and uncertainty.

## Jobs to be done

| ID | Job |
| --- | --- |
| JT01 | Discover objective website defects before shipping. |
| JT02 | Obtain enough evidence to understand and reproduce a defect. |
| JT03 | Provide actionable defect information to a coding assistant. |
| JT04 | Generate reusable tests that protect against recurrence. |
| JT05 | Verify that a correction resolves the intended defect. |

## User journeys

### A · Discover and report

1. Start an authorized local website.
2. Supply its URL and permitted scope.
3. Run bounded exploration and supported defect detection.
4. Let BreakBot attempt independent reproduction and generate evidence-backed reports.
5. Review or export the findings.

### B · Correct with an external coding assistant

1. Select a confirmed defect and obtain its reproduction instructions and evidence.
2. Give the exported report to Codex or another coding assistant as needed.
3. The developer or assistant corrects the application outside BreakBot.
4. Start the corrected website version.

An actionable export satisfies the initial handoff. The product remains independent of any particular assistant and requires no direct Codex API integration.

### C · Verify and prevent recurrence

1. Generate an executable regression test from the observed and reproduced defect.
2. Execute it on the defective version and validate the intended failure.
3. Execute the identical test on the corrected version.
4. Review both outcomes and the supporting evidence. If corrected behavior is unavailable, verification remains incomplete.
5. Export the executable test and verification record.

## MVP and feasibility

The approved MVP covers broken internal links, broken conventional images, and uncaught page-initialization JavaScript exceptions, as defined in the [requirements](REQUIREMENTS.md). The controlled spike demonstrated the defect-to-regression sequence for these three fixture categories. Production readiness, general website coverage, statistical reliability, and secure public deployment remain unvalidated. BugLab is the primary controlled benchmark for evaluation. [Feasibility](research/FEASIBILITY.md) · [Benchmark specification](research/BENCHMARK_SPECIFICATION.md)

## Conditional GO and delivery baseline

The operator approved **CONDITIONAL GO** for continued preparation. Plan against the complete runnable local CLI and the approved 18-case BugLab fallback. All three core defect categories and the mandatory verification workflow remain in scope. The desired lightweight web interface and the 30-case benchmark are conditional enhancements, subject to essential delivery progress and available capacity.

The target is zero additional paid infrastructure. Plan will refine the 55-hour expected estimate against 56 planned hours, with 14 hours reserved for contingency. Architecture and technology selection remain open. Numerical release thresholds and the Definition of Done remain provisional. Delivery depends on a feasible Plan, Master Discovery schedule approval, and verified competition rules. Production behavior and submission readiness remain unvalidated. [Viability assessment](research/VIABILITY_ASSESSMENT.md) · [Requirements](REQUIREMENTS.md) · [Risk register](research/RISK_REGISTER.md)
