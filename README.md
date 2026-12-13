# BreakBot

BreakBot is an evidence-first local website QA tool in planning for AI-assisted solo web developers. The approved MVP covers broken internal navigation returning HTTP 404, confirmed loading or decoding failures of visible conventional images, and uncaught page-initialization JavaScript exceptions.

The planned workflow explores explicitly authorized local targets within defined limits, detects and independently reproduces supported defects, and exports evidence-backed reports and executable regression tests. Verification calls for the same test to fail for the intended reason before correction and pass afterward, with execution evidence for both variants.

The minimum delivery plan is a complete runnable local CLI with an 18-case BugLab benchmark. The lightweight web interface and 30-case benchmark are conditional enhancements. BugLab will evaluate seeded defects, corrected variants, clean controls, and negative verification challenges.

Stage 01 · Understand closed with warnings after PR #1 merged. Stage 02 · Plan awaits separate authorization. Production implementation and the full BugLab benchmark have not started. A separate [controlled feasibility experiment](experiments/01-feasibility/README.md) demonstrated paired verification for three local fixture defects. General coverage, production reliability, and production security remain unevaluated.

## Project records

- [Project brief](docs/PROJECT_BRIEF.md)
- [Product requirements](docs/REQUIREMENTS.md)
- [Project status](PROJECT_STATUS.md)
- [Roadmap and Git workflow](docs/ROADMAP.md)
- [Decision log](docs/DECISION_LOG.md)
- [Benchmark specification](docs/research/BENCHMARK_SPECIFICATION.md)
- [Evaluation methodology](docs/research/EVALUATION_METHODOLOGY.md)
- [Understand audit and readiness](docs/research/UNDERSTAND_STAGE_REVIEW.md)
- [Prepared Plan handoff](docs/handoffs/01-understand.md)
- [Contributor and agent instructions](AGENTS.md)
- [Evidence index](evidence/EVIDENCE_INDEX.md)
- [Changelog](CHANGELOG.md)
- [Existing MIT license](LICENSE)
