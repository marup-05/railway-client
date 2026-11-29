# 05 — MVP Scope

## MVP thesis
Prove the core booking loop with production-minded qualities; deliberately exclude capabilities whose requirements are unresolved.

## In scope (M0)

| ID | Capability | FR ref | Confidence |
|---|---|---|---|
| M0-1 | Station/journey catalog and search | FR-1 | High (needs data source Q-05) |
| M0-2 | Seat hold + confirmed booking with reference | FR-3, W-1 | High (needs rules Q-09) |
| M0-3 | Customer ticket view / list own bookings | FR-4.1 | High |
| M0-4 | Passenger auth (register/login/session) | FR-2.1–2.2 | Medium (Q-03, Q-06) |
| M0-5 | Basic cancellation per approved rule | FR-4.2 | Medium (Q-09) |
| M0-6 | Admin catalog/inventory management | FR-7.1 | Medium (Q-03, Q-05) |
| M0-7 | Health endpoint, structured logs, repeatable local run, automated tests | NFR-6, NFR-7, NFR-10 | Medium (Q-04) |

## Explicitly out of MVP (deferred)

| Capability | Reason / decision |
|---|---|
| Online payment, refunds, webhooks | Scope unresolved `[OPEN Q-02]` |
| Email/SMS notifications | Channels/templates unresolved `[OPEN Q-10, Q-11]` |
| Staff, auditor roles and supporting UI | Role set unresolved `[OPEN Q-03]` |
| External railway data feed | Source unresolved `[OPEN Q-05]` |
| Audit trail UI, advanced reporting | `[OPEN Q-06]` |
| i18n / a11y beyond a baseline | `[OPEN Q-08]` |
| Mobile native app, loyalty, waitlist, seat maps | Not requested; backlog candidates |

## Proposed MVP exit criteria
- A passenger can search, hold, confirm, view and cancel a booking; an admin can maintain inventory.
- A concurrency test demonstrates no oversell (NFR-2).
- An automated test suite and documented local run pass.
- No secrets or sensitive PII appear in logs (NFR-1, NFR-8).
- Numeric NFR targets, if set, are met `[OPEN Q-07]`.

These criteria require sponsor confirmation.

## Future enhancements (candidate backlog)

| Priority | Enhancement | Depends on |
|---|---|---|
| P1 | Payment + refund integration | Q-02, Q-11 |
| P1 | Notification delivery | Q-10, Q-11 |
| P1 | Staff / assisted booking | Q-03 |
| P2 | External inventory / data integration | Q-05, Q-11 |
| P2 | Audit UI and reporting | Q-06 |
| P2 | Waitlist, seat maps, fare classes | Q-09 |
| P3 | i18n, a11y, mobile client | Q-08 |

Priorities are proposed; no dates are implied `[OPEN Q-12]`.
