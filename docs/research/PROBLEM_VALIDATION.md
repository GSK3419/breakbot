# Problem validation

The Stage 01 ChatGPT coordination chat conducted this secondary research on 5 December 2026. The operator provisionally approved the synthesis for continued investigation. The objective was to determine whether the underlying engineering problems warrant further work on BreakBot. The research leaves market demand, competitive originality, and product feasibility unvalidated.

## Problem hypotheses

| ID | Hypothesis | Assessment |
| --- | --- | --- |
| H-01 | Defects escape existing testing workflows. | **Supported**, particularly for automatically detectable accessibility defects. S11 found issues on evaluated homepages. It did not measure the sites' prior testing practices or all escaped defects. |
| H-02 | Small teams lack sufficient QA resources. | **Partially supported.** S03 documents general testing resource constraints. Evidence specific to the candidate segments remains insufficient. |
| H-03 | Exploratory testing requires repetitive effort. | **Partially supported.** General testing surveys describe competing priorities and perceived routine work (S02, S03). The amount of repetitive work in the proposed exploratory workflow remains unmeasured. |
| H-04 | Existing automated tests primarily verify anticipated behavior. | **Partially supported as a working hypothesis.** S09 and S12 illustrate scripted and recorded checks. The references do not establish prevalence or characterize existing discovery and exploratory tools. |
| H-05 | Incomplete bug reports create reproduction and investigation effort. | **Strongly supported** at the general software engineering level. S04, S05, and S06 document the importance of reproduction information and the problems caused by missing or inaccurate details. |
| H-06 | Creating regression tests for discovered defects requires additional engineering effort. | **Partially supported.** S04 documents difficulty supplying test cases. S12 illustrates recording as one way to begin test authoring. The sources do not quantify incremental regression-test effort or establish BreakBot-specific savings. |
| H-07 | Existing tools inadequately connect discovery, evidence, reporting, and regression verification. | **Broad hypothesis weakened on 13 December 2026.** Previously unvalidated. Competitor documentation shows substantial workflow overlap, including defect-specific reruns and regression promotion in Hercules. Transparent verification artifacts and measurable evidence quality remain an unvalidated opportunity. See the [competitor analysis](COMPETITOR_ANALYSIS.md#findings-that-affect-the-decision). |

## Findings

1. Observed testing behavior can differ from developers' expectations. S01 monitored 2,443 engineers over 2.5 years in IDEs used for Java and C# development. Most observed programming sessions ended without a test run. This motivates investigation of lower-effort QA workflows. Website-specific adoption remains an open question.
2. Respondents to Applause's functional-testing research reported insufficient time, changing requirements, and inconsistent environments. The commercial survey provides directional evidence on those constraints. Its respondents cannot stand in for all developers or for any proposed segment. See S03.
3. Reproduction steps, test cases, and stack traces help developers investigate bug reports. Soltani, Hermans, and Bäck interviewed 35 developers, surveyed 305, and examined issue repositories for 250 popular GitHub projects. Important elements were frequently absent. Their study links some elements to resolution time in sampled projects. It does not measure causal effects or expected savings for BreakBot. See S04–S06.
4. AI-assisted development is a candidate use case. DORA's research describes AI's effects in the context of existing engineering practices and organizational capabilities. The evidence does not establish that AI-generated websites are inherently defective or that AI-assisted developers want BreakBot. See S07 and S08.
5. Existing browser tooling provides trace replay, screenshots, DOM snapshots, network information, accessibility-test integrations, and test generation. Each capability already exists in the documented tools. An integrated workflow's value and differentiation remain open. See S09, S10, and S12.
6. The 2026 WebAIM Million analysis reported approximately 56.1 million automatically detected accessibility errors across one million homepages, averaging 56.1 per page. Its sample and automated method cover part of accessibility. The results do not establish full conformance or general website functionality. See S11.

## Counterarguments

- Existing tools already detect many common website defects, and coding agents can generate browser tests.
- Automated exploration can miss business logic defects. Generated tests can be incorrect or flaky, and false positives can add investigation work.
- Developers may prefer a simpler existing workflow. A controlled benchmark may overstate real-world effectiveness.
- Product demand and competitive differentiation remain unvalidated.

## Conclusion

The evidence justifies continued investigation. Reproducible defect reporting has the strongest support. The evidence is insufficient to approve a comprehensive autonomous QA platform, establish commercial demand, or claim competitive originality. The [user research notes](USER_RESEARCH.md) capture candidate users and unanswered questions.

## Source register

Research date **5 December 2026**. The operator reported that the coordination chat rechecked S01, S03, S05, and S11 during approval. The results below describe Codex's separate reference checks, which were limited to the supplied works and authoritative copies.

| ID | Title and publication date | Relevant finding and limitation | Codex verification |
| --- | --- | --- | --- |
| S01 | [Developer Testing in the IDE: Patterns, Beliefs, and Behavior](https://doi.org/10.1109/TSE.2017.2776152), March 2019 journal issue | Observed testing differs from some reported practices. IDE observations in Java and C# have limited relevance to browser QA and do not capture every test run outside the IDE. | DOI open unavailable. Confirmed the study scope and findings via the [TU Delft repository](https://repository.tudelft.nl/record/uuid:a63e79e0-e0e4-48cd-81ed-87f163810538) and the [journal article copy](https://repository.tudelft.nl/file/File_5d9fcf01-be2c-4456-a6fe-c5bd3c513389#page=3). |
| S02 | [A Survey on What Developers Think About Testing](https://arxiv.org/abs/2309.01154), 3 September 2023 preprint | Respondents described testing as routine work they sometimes deprioritize. Self-reported motivation does not measure repetition in website exploration or show how often defects escape. | Accessible. Checked article abstract. |
| S03 | [2025 State of Digital Quality in Functional Testing](https://www.applause.com/press-release/2025-state-of-digital-quality-functional-testing/), press release 17 September 2025 | Respondents cited time, inconsistent environments, and changing requirements. Commercial survey, with limited generalizability. | Accessible. Checked press release and [functional-testing report summary](https://www.applause.com/wp-content/uploads/2025-sdq-functional-testing.pdf#page=3). They describe the challenges in different contexts, so the synthesis avoids combining their rankings or percentages. |
| S04 | [What Makes a Good Bug Report? (Revision 1.1)](https://www.st.cs.uni-saarland.de/publications/details/bettenburg-tr-2008/), March 2008 technical report | Reproduction steps, stack traces, and test cases help investigation. Evidence comes from selected open-source projects. | Accessible. Checked the [technical report](https://www.st.cs.uni-saarland.de/publications/files/bettenburg-tr-2008.pdf). |
| S05 | [The Significance of Bug Report Elements](https://doi.org/10.1007/s10664-020-09882-z), 14 September 2020 | Reproduction information and diagnostic details were valued and frequently absent. Interview and survey findings and repository associations do not establish product-specific benefit. | Accessible. Checked the publisher abstract for study counts and findings. |
| S06 | [Survey Reproduction of Defect Reporting in Industrial Software Development](https://doi.org/10.1109/esem.2011.28), September 2011 conference | Respondents at six organizations valued reproduction steps and observed behavior. The sample is limited. | The supplied shortened title omits “Survey Reproduction of.” Confirmed the full title and relevant findings in the indexed IEEE abstract. Direct DOI access was unavailable. |
| S07 | [DORA 2025 State of AI-assisted Software Development Report](https://research.google/pubs/dora-2025-state-of-ai-assisted-software-development-report/), 2025 | AI effects interact with existing organizational capabilities. This is general software-delivery evidence. | Accessible. Checked the Google Research abstract. |
| S08 | [DORA 2024 research summary](https://dora.dev/research/2024/2024-DORA-Report-Infographic.pdf), 2024 | Reports benefits alongside a delivery-stability tradeoff. These associations do not establish the quality of AI-generated websites. | Direct PDF open unavailable. Checked the [indexed primary PDF](https://dora.dev/research/2024/2024-DORA-Report-Infographic.pdf#page=1) and [DORA report summary](https://dora.dev/research/2024/dora-report/). |
| S09 | [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer), maintained documentation, publication date unavailable | Recorded traces include screenshots, DOM snapshots, and network data. Documentation describes capabilities, with no measurement of adoption or workflow outcomes. | Accessible. Checked documentation. |
| S10 | [Playwright Accessibility Testing](https://playwright.dev/docs/accessibility-testing), maintained documentation, publication date unavailable | Documents an axe integration and the limits of automated checks. It does not establish full accessibility coverage. | Accessible. Checked documentation. |
| S11 | [WebAIM Million 2026](https://webaim.org/projects/million/), 2026 report, February 2026 analysis | WAVE detected about 56.1 million errors across one million sampled homepages. The study is limited to detectable homepage accessibility issues. | Accessible. Checked sample, methodology, and aggregate results. |
| S12 | [Playwright Test Generator](https://playwright.dev/docs/codegen), maintained documentation, publication date unavailable | Generates tests from recorded browser actions. Generation alone does not establish test correctness, stability, or defect-discovery coverage. | Accessible. Checked documentation. |
