# 06 — Risks and Open Questions

This is the single decision registry. Other documents reference `Q-nn`; do not introduce new identifiers elsewhere.

## Constraints (facts)
- Workspace was empty at inspection: no Git repo, no code, no manifests, no installed dependencies, no prior conventions.
- Only authoritative input is the project brief and the seven required document names.
- Documentation-only phase: no code, packages or application initialization performed.
- Portfolio-grade plus production-minded intent; timeline and team are undefined `[OPEN Q-12]`.

## Open questions

| ID | Question | Why it matters | Blocks | Status |
|---|---|---|---|---|
| Q-01 | Which client / server / data-store stack? | Determines architecture, testing and deployment. | 01 architecture, 07 Phase 1 | Open |
| Q-02 | Are online payment and refunds in the MVP? | Changes booking flow, state model and compliance. | FR-5, W-2, 05 exit | Open |
| Q-03 | What is the exact role set and is guest checkout allowed? | Drives authentication and permission matrix. | 03, FR-2, FR-7 | Open |
| Q-04 | What is the deployment / operations target? | Shapes configuration, observability and CI. | NFR-6/10, 07 Phase 6 | Open |
| Q-05 | What is the source of station/train/schedule/inventory data? | Determines admin scope and data model. | FR-1, FR-7, J-1 | Open |
| Q-06 | What privacy, retention, compliance and separation-of-duty rules apply? | Affects PII handling, audit and refunds. | NFR-1/8, 03, FR-8 | Open |
| Q-07 | What are the concrete NFR targets (concurrency, latency, availability, RPO/RTO)? | Prevents untestable claims. | NFR-3/4/5, 05 exit | Open |
| Q-08 | What device, accessibility and locale targets apply? | Defines UI requirements and test scope. | NFR-9 | Open |
| Q-09 | What are the business rules (cancellation window, fares, seat classes, quotas, hold TTL)? | Core correctness and edge cases. | FR-3/4/7, W-1, state model | Open |
| Q-10 | Which notification channels and templates are needed? | Scope of FR-6. | FR-6, J-1 | Open |
| Q-11 | Which external providers (identity, payment, email/SMS) are used? | Adapter design and secrets handling. | FR-2/5/6, NFR-1 | Open |
| Q-12 | What are the timeline, team size and review cadence? | Roadmap sequencing and effort. | 07 all phases | Open |

## Technical risks

| Risk | Impact | Mitigation | Related |
|---|---|---|---|
| Overselling seats under concurrency | Invalid tickets, trust loss | Atomic inventory/hold design, idempotency, concurrency tests | Q-01, Q-07, Q-09 |
| Ambiguous business rules encoded late | Rework, incorrect behavior | Keep rules configurable; close Q-09 before domain implementation | Q-09 |
| Payment scope creeps into MVP | Schedule and compliance blow-up | Explicit MVP exclusion until Q-02 is closed | Q-02, Q-11 |
| External data / integration dependency | Blocked demo | Prefer seeded data until source is decided; isolate adapters | Q-05, Q-11 |
| Security / PII mistakes in a portfolio demo | Credibility and real risk | Baseline NFR-1/NFR-8; no real PII until Q-06 | Q-06 |
| Unrealistic NFR targets | Unachievable acceptance | Require measurable targets before committing | Q-07 |
| Single-developer portfolio timebox | Incomplete hardening | Phase gates and MVP exclusions | Q-12 |
| Rigid data model for fare / seat rules | Costly changes | Domain separation; rules behind an interface | Q-09 |

## Explicit assumptions to validate (not silent)
- A web client with an API backend is a common portfolio shape; **not committed** `[OPEN Q-01]`.
- A relational transactional store is a candidate for inventory correctness; **not committed** `[OPEN Q-01]`.
- Seeded synthetic data is sufficient for a demo until Q-05 is closed.
- Terms "journey", "hold", "booking" are working definitions only `[OPEN Q-09]`.

## Decision log (empty — fill as questions close)

| Date | Question | Decision | Decided by | Impacted docs |
|---|---|---|---|---|
| — | — | — | — | — |
