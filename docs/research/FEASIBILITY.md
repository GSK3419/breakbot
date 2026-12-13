# Technical feasibility

BB-01-005B consolidated the coordination chat's documentation research and the BB-01-005A controlled experiment on 13 December 2026. The objective was to assess whether BreakBot can identify an objective website defect, reproduce it, generate a test that asserts healthy behavior, and verify that test against both defective and corrected behavior.

## Method and scope

Codex reviewed the [experiment source and instructions](../../experiments/01-feasibility/README.md), [ground truth](../../experiments/01-feasibility/GROUND_TRUTH.md), [spike evidence](../../evidence/01-understand/task-01-005A.md), and [results JSON](../../evidence/01-understand/task-01-005A-results.json). Read-only reconciliation counted and timed executions from the JSON, regenerated the expected module text in memory, and checked its checksums against the records. Documentation was checked separately for technology capabilities. This synthesis ran no browser experiments.

The experiment used Windows 22H2 x64, Node.js v26.13.1 with its built-in WebSocket, npm 11.20.0 available, and Chrome 158.0.8127.108. Playwright was unavailable. The runner used direct Chrome DevTools Protocol, a disposable browser profile, and loopback fixture servers. It required no installation or paid service.

The first setup attempt lost its DevTools connection in the sandbox (7.232 s). The escalated retry reached Chrome but its resolver rule blocked the numeric loopback address (1.534 s). The runner was corrected to exclude `127.0.0.1` from that rule. Both setup attempts recorded zero primary executions and are excluded from the evaluated runtime.

## Findings

| ID | Topic | Evidence and boundary |
| --- | --- | --- |
| F01 | Bounded crawling | Technically plausible with same-scope link traversal, URL resolution, deduplication, and explicit limits. Research starting values are 20 pages, depth 2, sequential execution, and 120 seconds maximum scan duration. Request budgets and scope checks also need definition. These are proposals. The spike used fixed routes and did not evaluate general crawling. |
| F02 | Browser automation | Playwright documents page and network APIs, isolated contexts, a runner, and evidence tooling (T01–T09, T15–T18). The spike exercised direct CDP (T19–T23). Playwright remains documentation-only here. |
| F03 | Broken internal links | Controlled support. T1 re-read the observed anchor, so changing its target from `/missing-guide` to `/guide` was a valid correction. HTTP errors and redirects require context. A transport failure is a separate outcome (T02). GET testing does not exercise click handlers. |
| F04 | Uncaught JavaScript exceptions | Controlled support for an initialization exception. The listener preceded navigation and capture included a 250 ms wait after DOM readiness was observed. T3 matched the exception message and script path, and required a healthy initialization marker for a pass. Delayed exceptions beyond this window remain unevaluated (T01, T20). |
| F05 | Broken images | Controlled support for a conventional image. T2 used HTTP response, decoding, and intrinsic width. Completion alone can include broken images, and zero width can mean that data or dimensions are unavailable (T10–T11). A pending resource was inconclusive. General network-resource defect detection remains unvalidated. |
| F06 | Technical evidence | The JSON retained route and element identity, status and redirect chain, image loading state and timing, exception location, console events, assertion, timestamps, durations, and source checksums. Screenshots and traces are documented tool capabilities (T04–T05). The spike retained structured records only. |
| F07 | Independent reproduction | Each of the three findings reproduced in a fresh browser context. Context reset limits state carryover (T03, T17, T19). This sample does not establish general reproducibility. |
| F08 | Structured reporting | JSON reporting was demonstrated. Production human-readable report generation remains a candidate capability. |
| F09 | Test generation | A trusted template serializes the reproduced defect record and invokes the applicable healthy-state assertion. Three executable modules were generated. Arbitrary test generation remains untested. Playwright Codegen documents recording user actions (T07). |
| F10 | Regression verification | Identical test source was used on each pair. All nine defective executions matched the intended failure and all nine corrected runs passed. Negative runs exercised unrelated and inconclusive outcomes. Details follow below. |
| F11 | Benchmark | Small defective, corrected, and clean fixtures supported controlled evaluation. Final BugLab remains proposed. Holdout cases and broader coverage belong in later evaluation design. |
| F12 | Responsive layout | Documentation supports measuring horizontal overflow with `scrollWidth` and `clientWidth` (T12–T13). Intentional overflow and viewport choices require interpretation. Defer from initial core scope. |
| F13 | Automated accessibility | Documentation supports integrating axe checks (T14). Automated coverage is partial and cannot establish WCAG conformance. Defer from initial core scope. |
| F14 | Deterministic execution | The evaluated workflow used deterministic rules and templates without runtime LLM integration. Deterministic execution remains an approved engineering principle. Browser behavior can still vary. |
| F15 | Authorization and network isolation | Restricted local execution is the preferred initial candidate. The spike's loopback and resolver setup did not validate a production security boundary. Unrestricted public URL scanning is excluded from initial scope (T15–T17, T23). |
| F16 | Runtime, cost, and deployment | The full evaluated run took 15.342 seconds. The sum of the 18 primary execution durations was 8.315 seconds. Both values describe this fixture setup. Production throughput, hosting, and operational costs are unmeasured. |

## Primary execution matrix

Durations in milliseconds are ordered by attempt. All three test sources were regenerated in memory from the recorded reproduced findings and matched the retained SHA-256. Every recorded before/after hash matched its test's retained source hash.

| Category and test | Initial observation / fresh reproduction | Defective attempts 1–3 | Corrected attempts 1–3 | Matching checksums | Final classification |
| --- | --- | --- | --- | --- | --- |
| Broken internal link · D1/T1 | Detected HTTP 404, 470 ms / reproduced, 415 ms | Intended assertion failures · 462, 448, 433 | Passes · 407, 434, 439 | 6/6 | Regression verified |
| Broken image · D2/T2 | Detected 404, decode rejection, and zero intrinsic width after completion, 426 ms / reproduced, 432 ms | Intended assertion failures · 442, 409, 454 | Passes · 432, 496, 499 | 6/6 | Regression verified |
| Initialization exception · D3/T3 | Detected `Error: Fixture initialization exception` at `/startup.js:1:7`, 426 ms / reproduced, 429 ms | Intended assertion failures · 530, 502, 497 | Passes · 471, 501, 459 | 6/6 | Regression verified |

Hash equality supports test-source integrity. Assertion correctness and full environment equivalence require separate evidence. The run used the same browser and comparable local settings, with a fresh context per attempt and no automatic retries. These repetitions concern three defects in a fixed fixture set.

### Controls and negative runs

| Condition | Recorded result |
| --- | --- |
| Clean redirect | 302 followed by 200, initialized page, zero findings, 482 ms. |
| Clean delayed image | HTTP 200 after a measured 406 ms resource response, successful decode, intrinsic width 30 px, zero findings, 575 ms. |
| Clean informational console | `Fixture initialized` at informational level, healthy initialization, zero findings, 446 ms. |
| Corrected server unavailable | T1, T2, T3 recorded connection refusal in 140, 225, and 231 ms. Infrastructure failure and verification incomplete for each. |
| Missing source anchor | T1 reported unexpected assertion failure in 437 ms. |
| Pending resource | T2 reported inconclusive in 1,237 ms. |

Three clean controls produced zero findings, and all five negative outcomes had zero intended-failure matches. These counts describe the evaluated cases. A general false-positive rate and production flakiness rate remain unmeasured.

### Approved engineering principles

- Generate tests that assert healthy behavior. Require a failure for the intended reason against defective behavior and a passing run against corrected behavior.
- Verify the same test source and retain execution evidence for both variants. Keep infrastructure and unrelated assertion outcomes distinct from defect matches.
- Use incomplete verification when corrected behavior is unavailable. Preserve inconclusive and intermittent outcomes for review.

BB-01-007 will convert these principles into formal requirements.

## Technology candidates for Plan

| Dimension | Direct CDP | Playwright |
| --- | --- | --- |
| Evidence | Demonstrated with the installed Chrome and built-in Node WebSocket. | Mature documented browser automation, higher-level abstractions, runner, and evidence tools. BB-01-005A did not exercise it. |
| Engineering and reproducibility | Lower-level lifecycle and event handling. The spike implemented context creation, startup handling, isolation, and results recording. Version changes may require adapter maintenance. Chromium-focused. | Built-in contexts, reporting, assertions, tracing, and fixture integration may reduce custom code. Browser and package versions still need pinning and validation. |
| Installation and delivery | No additional installation in this environment. Existing browser availability and compatible debugging configuration are dependencies. | A local package and compatible browser executable or download are needed. Validate setup, network restrictions, and delivery cost before selection. |
| Security and testing | Explicit profile isolation and network boundaries remain engineering responsibilities. | Higher-level routing and contexts help with testing. A separate authorization and egress boundary is still required. |

Keep both candidates through Plan. Compare implementation effort, maintenance, repeatability, testing and reporting support, installation, isolation, and delivery risk. A standalone rerun solely to use Playwright is deferred.

## Recommended candidate scope and conclusion

Keep broken internal links, broken images, and page-initialization JavaScript exceptions as **provisional MVP candidates**. Prefer restricted execution on explicitly authorized targets and benchmark fixtures with defective, corrected, and clean variants. Production design needs separate network boundary validation, scope budgets, evidence redaction and retention, and controls for executing generated tests. [Risk register](RISK_REGISTER.md)

The evidence-first defect-to-regression workflow is technically feasible in the evaluated local environment. All three controlled categories support continued work on evaluation methodology. One browser and a small fixture set leave general coverage, statistical reliability, secure public deployment, production readiness, and competitive superiority unvalidated. Final MVP, audience, architecture, and technology stack remain open.

## Source register

Checked on **13 December 2026**. These checks confirm accessible documentation and its stated capabilities. They add no experimental executions or production compatibility claims.

| ID | Reference | Verification |
| --- | --- | --- |
| T01 | [Playwright Page API](https://playwright.dev/docs/api/class-page) | Accessible. Checked page events, including uncaught page errors and DOM readiness. |
| T02 | [Playwright Request API](https://playwright.dev/docs/api/class-request) | Accessible. Checked the distinction among HTTP error responses, redirects, and transport failure. |
| T03 | [Playwright browser isolation](https://playwright.dev/docs/browser-contexts) | Accessible. Checked fresh browser contexts as the unit of isolation. |
| T04 | [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) | Accessible. Checked trace inspection and available diagnostic artifacts. |
| T05 | [Playwright Tracing API](https://playwright.dev/docs/api/class-tracing) | Accessible. Checked context-level tracing. Test assertions require appropriate runner tracing. |
| T06 | [Playwright assertions](https://playwright.dev/docs/test-assertions) | Accessible. Checked assertions and retry behavior. These APIs were untested in the spike. |
| T07 | [Playwright test generator](https://playwright.dev/docs/codegen) | Accessible. Checked recording of browser actions and assertion generation. This is distinct from generating a test from a defect record. |
| T08 | [Playwright retries](https://playwright.dev/docs/test-retries) | Accessible. Checked configurable test retries and runner outcome categories. |
| T09 | [Playwright web server configuration](https://playwright.dev/docs/test-webserver) | Accessible. Checked local server configuration and readiness integration. |
| T10 | [MDN image naturalWidth](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/naturalWidth) | Accessible. Checked intrinsic dimensions and the meaning of an unavailable width. |
| T11 | [MDN image complete](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/complete) | Accessible. Checked that completion can include a broken image and can change asynchronously. |
| T12 | [MDN scrollWidth](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollWidth) | Accessible. Checked content width and overflow measurement. |
| T13 | [MDN clientWidth](https://developer.mozilla.org/en-US/docs/Web/API/Element/clientWidth) | Accessible. Checked inner width and root viewport behavior. |
| T14 | [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing) | Accessible. Checked axe integration and automated coverage limits. |
| T15 | [OWASP SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) | Accessible. Checked defensive design guidance for trusted destinations and network-layer controls. |
| T16 | [Playwright network guide](https://playwright.dev/docs/network) | Accessible. Checked event monitoring and routing. Browser-level interception has service-worker limitations. |
| T17 | [Playwright BrowserContext API](https://playwright.dev/docs/api/class-browsercontext) | Accessible. Checked context-level browser controls and request routing. |
| T18 | [Playwright installation](https://playwright.dev/docs/intro) | Accessible. Checked documented platform, Node.js, and browser setup requirements. Installation and compatibility were not exercised. |
| T19 | [CDP Target domain](https://chromedevtools.github.io/devtools-protocol/tot/Target/) | Protocol index accessible. Checked context lifecycle in the [official protocol definition](https://raw.githubusercontent.com/ChromeDevTools/devtools-protocol/master/pdl/domains/Target.pdl). |
| T20 | [CDP Runtime domain](https://chromedevtools.github.io/devtools-protocol/tot/Runtime/) | Protocol index accessible. Checked exception and console events in the [official protocol definition](https://raw.githubusercontent.com/ChromeDevTools/devtools-protocol/master/pdl/js_protocol.pdl). |
| T21 | [CDP Network domain](https://chromedevtools.github.io/devtools-protocol/tot/Network/) | Protocol index accessible. Checked request and response events in the [official protocol definition](https://raw.githubusercontent.com/ChromeDevTools/devtools-protocol/master/pdl/domains/Network.pdl). |
| T22 | [Node.js v26.13.1 WebSocket](https://nodejs.org/download/release/v26.13.1/docs/api/globals.html#websocket) | The latest-v26.x alias could not be opened. The exact-version documentation was accessible and documents the built-in WebSocket. |
| T23 | [Chrome remote debugging profile requirements](https://developer.chrome.com/blog/remote-debugging-port) | Accessible. Checked the separate profile requirement for remote debugging on current Chrome. |
