# 07 — Development Roadmap

## Status & gates
All phase deliverables below are **proposed** until the authorization gate is passed.

- **G0 — Authorization gate:** No code may be written until the sponsor explicitly approves development and closes at least Q-01, Q-02, Q-03, Q-05 and Q-07.
- Each phase has an exit gate; later phases may be reordered only if dependencies permit.

## Phases

| Phase | Goal | Depends on | Deliverables | Exit gate |
|---|---|---|---|---|
| 0 — Discovery & decisions | Close the decision registry; freeze MVP and NFR targets. | Sponsor input | Updated `01`–`06`, completed decision log. | Q-01…Q-05, Q-07 and Q-09 closed sufficiently to design. |
| 1 — Foundation | Agreed stack scaffold, repo conventions, CI, domain skeleton, persistence, auth skeleton. | G0, Q-01, Q-04, Q-06 | Buildable project, test harness, health endpoint. | Local run + CI green; no business features required. |
| 2 — Inventory & catalog | Stations, trains, schedules, seat inventory and concurrency strategy. | Q-05, Q-09, Phase 1 | Catalog APIs, admin CRUD, holding mechanism. | Concurrency test shows no oversell. |
| 3 — Booking core | Search → hold → confirm → ticket → cancel. | Phase 2, Q-09 | J-1 and J-2 implemented per FR-3/FR-4. | MVP booking loop demonstrable. |
| 4 — Back-office | Admin rule/config UI and booking oversight. | Phase 3, Q-03 | FR-7 complete for the chosen roles. | Role matrix verified. |
| 5 — Hardening | Security review, NFR validation, observability, accessibility baseline. | Q-06…Q-08, Phases 1–4 | Test suite, logs/metrics, updated docs. | NFR targets met or formally waived. |
| 6 — Portfolio packaging | Deployment artifacts, demo data, README, screenshots. | Q-04, Phase 5 | Deployable demo, concise case-study docs. | Reviewer can run within an agreed number of steps. |
| 7 — Future increments | Payments, notifications, staff, integrations, i18n. | Q-02, Q-10…Q-12 | Items from the backlog in `05-mvp-scope.md`. | Prioritized by sponsor. |

## Sequencing notes
- Phase 1 must not start before explicit approval (G0).
- Payment work remains in Phase 7 unless Q-02 is closed to include it earlier.
- Documentation is updated with each phase; architecture decisions are recorded in the `06` decision log.
- No dates or effort estimates are provided until Q-12 is answered.
