# BB-01-005A controlled feasibility spike

This is disposable Stage 01 research. It uses Node.js 26 and an existing Chromium-based Chrome with the DevTools Protocol. The experiment has no npm or browser downloads. Chrome uses a new temporary profile and a loopback debugging socket. The fixture servers use ephemeral loopback ports.

From the repository root on Windows, run `node experiments/01-feasibility/run.mjs`. Set `BREAKBOT_SPIKE_CHROME` to the Chrome executable if it is outside the default Windows location. Generated tests and the JSON report are written to the experiment's ignored `test-results` directory. The report includes the generated sources. With the fixture servers running, each generated module exports a function taking the browser adapter and a fixture base URL.

The [ground truth](GROUND_TRUTH.md) was written before detector execution. The run orchestrator supplies page URLs, while the observation module derives candidates from the rendered DOM, actual HTTP responses, and browser events. The generator receives only independently reproduced defect records. Pair execution uses the same generated module and source hash with a different base URL and a fresh browser context for every execution.

Exception capture starts before navigation and ends 250 ms after DOMContentLoaded. Image observations allow up to 800 ms for decoding and consider resource responses, completion, and intrinsic width. Links are checked as bounded same-origin GETs with redirects followed within that origin. The regression re-resolves the source anchor on each run, so the corrected fixture can change its destination.

The fixture server and runner exercise static pages, a conventional image, and one initialization exception. Intrinsic width and decode success do not establish visual correctness. Matching error text and script location is a narrow signature. Longer-running exceptions, dynamic link workflows, lazy images, and general site coverage are outside this spike.

See the [task evidence](../../evidence/01-understand/task-01-005A.md) for the recorded run and limitations.
