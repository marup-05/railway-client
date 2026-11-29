# 01 — Project Overview

## Status & reading guide
Draft v0.1 — blueprint only. At inspection, the workspace was empty: no application code, manifests, Git history, or prior docs. Nothing outside `docs/` is created. Statements tagged `[OPEN Q-nn]` point to the decision registry in `06-risks-and-open-questions.md`; they are proposed, not approved.

## Vision (from the project brief)
A **production-minded, portfolio-grade Railway Ticket Booking System**. "Production-minded" means correctness, security, operability and testability are treated as first-class concerns even if the first release is a portfolio demonstration.

## Objectives

**Stated by sponsor**
- Deliver an end-to-end ticket booking experience suitable for a portfolio.
- Keep the system production-minded.

**Architectural objectives (proposed — confirm)**
- Separation of client, API, domain and persistence concerns.
- Transactionally safe seat allocation under concurrent demand.
- Repeatable local setup, automated tests, and basic operability (health, logs).
- Decisions captured in documentation rather than left implicit in code.

Depends on `[OPEN Q-01, Q-04, Q-07]`.

## Scope boundaries

| Area | Current position | Decision needed |
|---|---|---|
| Core lifecycle: search → hold → confirm → ticket → view/cancel | Candidate MVP core | Business rules `[OPEN Q-09]` |
| Accounts & roles | Passenger-centric baseline | Role set / guest access `[OPEN Q-03]` |
| Online payment, refunds | Not assumed in MVP | `[OPEN Q-02]` |
| Catalog data origin | Not assumed | Seed vs admin vs external `[OPEN Q-05]` |
| Notifications | Deferred unless required | `[OPEN Q-10, Q-11]` |
| Deployment target | Undefined | `[OPEN Q-04]` |
| Numeric NFR targets | Undefined | `[OPEN Q-07]` |

## High-level logical architecture (technology-neutral)

```text
Client → API / Application → Booking Domain → Persistence
                        ↘ Integration adapters (identity, payment, notify)
```
Integration adapters are conditional on `[OPEN Q-02, Q-10, Q-11]`. No technology choice is made yet `[OPEN Q-01]`.

## Document map
- `02-requirements.md` — proposed functional/non-functional requirements and traceability.
- `03-user-roles.md` — candidate roles and permission matrix.
- `04-user-workflows.md` — journeys, system workflows, state model.
- `05-mvp-scope.md` — MVP inclusion/exclusion and future backlog.
- `06-risks-and-open-questions.md` — decision registry, risks, constraints.
- `07-development-roadmap.md` — ordered phases and approval gates.

## Working glossary (definitions to confirm `[OPEN Q-09]`)
- **Journey**: a scheduled train service between two stations on a date.
- **Inventory**: seats available for a journey and class.
- **Hold**: short-lived reservation that prevents oversell.
- **Booking**: confirmed customer reservation with a reference.
- **Ticket**: customer-facing artifact derived from a booking.
