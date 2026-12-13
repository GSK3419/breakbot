# Master Discovery decision brief · UR-05 execution environment

**13 December 2026 · Interim Plan coordination handoff.** No available environment has been verified for independent network enforcement and process containment. UR-05 remains a mandatory gate before Stage 03, and BB-02-003B remains unauthorized. The decisions below are Proposed. [Project status](../../PROJECT_STATUS.md)

## Evidence and current candidate dispositions

| Record | Observed outcome |
| --- | --- |
| [BB-02-003](../../evidence/02-plan/task-02-003.md) | Documented the security boundary, acceptance controls and proposed regression semantics. No empirical enforcement or containment evidence was collected. |
| [BB-02-003A](../../evidence/02-plan/task-02-003A.md) | VirtualBox was present, but neither registered guest was verified disposable and isolated. One readable Windows-type configuration had an enabled host-facing or external-capable adapter. |
| [BB-02-003C](../../evidence/02-plan/task-02-003C.md) | Recommended prepared native Linux as the primary feasibility candidate, with WSL2 as a conditional fallback. Neither was verified ready. |
| [BB-02-003D](../../evidence/02-plan/task-02-003D.md) | Recommended NO-GO for WSL2 on the current laptop within the submission schedule. Windows Home 22H2 is out of servicing, WSL2 prerequisites are unverified, and available memory was low at both samples. |

Prepared native Linux is the **Proposed primary feasibility candidate**. WSL2 on the assessed laptop is **NO-GO within the schedule**. Native Windows is deferred pending independent enforcement feasibility. A Windows VM is deferred on the current hardware. A Linux container is deferred pending a suitable runtime and environment. A disposable remote Linux lab is an alternative requiring explicit approval. Browser interception, a proxy, a container, or an isolated runtime alone provides insufficient evidence of independent enforcement. [Security design](../SECURITY_DESIGN.md)

## Options for Master Discovery

| Option | Prerequisites and approval | Advantages, disadvantages and schedule effect |
| --- | --- | --- |
| **A · Existing prepared native Linux machine** | Confirm actual availability, operator permission, supported Linux/kernel, headroom, delegated or admin setup, trusted evidence handling, safe restoration, and separate experiment authorization. | Fewest platform layers and an ordinary local Linux app can exercise the end-to-end path. Requires access to another prepared system. Prior estimates are **1–3 active hours** for staging and **3–5** for experimentation once available. Allow **6–12** for boundary implementation and validation after feasibility. Access lead time is unknown. |
| **B · Disposable remote Linux environment** | Explicitly approve access, scope, any expenditure, no production data, disposal, evidence retention, and the separate experiment. Require a permitted lab with effective kernel controls and an agreed restoration owner. | Offers another route if A is unavailable. Introduces access, evidence-transfer and topology review. Budget a provisional **2–5 active hours** for access/setup review and staging, plus the candidate **3–5-hour** experiment if equivalent. Lead time, cost and implementation delta are unknown. Lab evidence alone leaves ordinary local deployment unverified. |
| **C · Revised release-platform strategy** | Require feasibility evidence, ordinary-site and requirement reconciliation, eligibility verification under UR-02, and explicit platform approval. | Can align validated execution with delivery, with an adoption cost for developers using Windows-only sites. Allow **2–4 active hours** for a decision package, then reforecast clean-install and compatibility work. Retain the conditional Windows direction pending a decision. |
| **D · Continue platform-independent Plan work** | Authorize the next bounded planning task with platform-dependent fields and gates marked pending. | Preserves schedule progress on contracts and evaluation. Does not unblock Build. Allow a provisional **2–3 active hours** for the first BB-02-004 slice and reconcile all remaining planning in BB-02-007. |
| **E · Revisit project viability if a defensible lab cannot be secured** | Master Discovery reviews readiness evidence, actual capacity, and schedule or scope implications. Any change needs explicit approval and requirements reconciliation. | Makes a delivery decision visible before time is committed to an unproven boundary. Allow **1–2 active hours** to prepare and review the decision, with coordination lead time unknown. Independent enforcement remains mandatory. |

**Recommendation:** Choose D while Master Discovery checks A first. Consider B only if an isolated lab can be explicitly approved and supplied in time. Use E if neither can be secured promptly, or C only after the evidence and product implications are understood. This handoff is a decision brief. It grants no experiment, procurement, implementation or release authorization.

## Platform-independent Plan work

| Task | Can progress with separate authorization | Hold pending decisions |
| --- | --- | --- |
| BB-02-004 · Data contracts and CLI | Document versioned identities and links for runs, findings, evidence, tests, and variants. Specify sanitized report fields, artifact references, incomplete/failure representations, and CLI inputs, output behavior and safe errors. Mark any draft verification statuses that depend on UR-03 as Proposed. | Effective network authority, address resolution and supported endpoint profiles, platform-specific paths and identities, worker or supervisor transport, hard limits, teardown mechanics, and platform exit-code commitments tied to UR-05. |
| BB-02-005 · Benchmark and evaluation | Refine the 18-case inventory, fixture intent, clean controls, evaluator separation, negative cases, scoring and reporting. | Final fixture networking and topology, empirical preflight, and protocol freeze before resolving UR-04 and other applicable decisions. |
| BB-02-006 · Test strategy and traceability | Map Musts and existing A01–A10 acceptance references to test layers, required observations, and expected evidence. | Platform harness, enforceable resource and network probes, and all empirical results. |
| BB-02-007 · Implementation and release | Sequence the platform-independent dependencies, update capacity from actual time, and draft conditional milestones and release obligations. | Final schedule commitment, Windows or Linux support claims, installer and compatibility choices, and release eligibility confirmation. |
| BB-02-008 · Plan audit and closure | Prepare and eventually perform a documentation audit against scope, decisions, evidence, and open gates. | Plan closure and authorization to start Build. UR-03 and UR-05 dispositions and operator approval remain required. |

The bounded BB-02-004 slice ends with a draft contracts and CLI specification and a list of pending decisions. It excludes implementation, detailed security-policy serialization, and acceptance of any execution platform. [Requirements](../REQUIREMENTS.md) · [Proposed verification semantics](../REGRESSION_SEMANTICS.md)

## Schedule and gate

Completed Plan work includes baseline and alternatives, proposed semantics and security design, and the Windows, platform and WSL2 assessments. Remaining effort consists of platform-independent planning, environment access or provisioning, the selected feasibility run, boundary implementation, and clean-install and ordinary-site compatibility validation. The earlier **99.9 usable hours** was an estimate at a prior checkpoint. The **60–70 expected** and **89–99 difficult** examples already included one experiment and one boundary allowance. Use the selected candidate's figures in place of those allowances and price setup and release deltas separately. Reconcile actual remaining work in BB-02-007. Preserve the **14-hour contingency**, keep **27 December** for submission, and allocate no implementation effort to the optional web UI or expanded benchmark. [Prior scenario analysis](../../evidence/02-plan/task-02-003C.md#delivery-and-remaining-decisions)

The historical **14–15 December Plan window** may accommodate bounded drafting. It is **at risk and unreliable for Stage 02 closure** without a verified lab and security evidence. Keep the proposed dates pending operator reforecast. UR-03 remains Proposed. UR-05 remains open, and Stage 03 stays blocked until the required evidence and approvals are obtained. [Historical schedule](../../PROJECT_STATUS.md#schedule-escalation) · [Stage workflow](../ROADMAP.md)
