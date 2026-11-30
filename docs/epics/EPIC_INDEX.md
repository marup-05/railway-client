# Epic Index — Railway Express Ticket Booking & Management System

## Purpose
This index organizes the approved blueprint into Epics, User Stories, and implementation tasks. It references `docs/01`–`07`, `docs/backend/`, `docs/design/USER_FLOWS.md`, and `docs/TECH_STACK.md`; it does not replace them.

## Status legend
- **Planned — not started:** scope documented; no implementation or development approval.
- **Decision-gated:** story/task depends on an open question; do not invent the missing rule.
- **P0:** critical path to a working booking system.
- **P1:** required for complete MVP/portfolio readiness.

## Global constraints
- Documentation only; no code, packages, configs, or existing files were modified.
- Strict exclusions apply everywhere: no Stripe, email service, email verification, booking emails, SMS, in-app notifications, or notification system (`02-requirements.md`).
- Unresolved rules stay in `06-risks-and-open-questions.md`; no business-rule values are assumed.
- No estimates/dates until `[OPEN Q-14]` is answered.
- Each Epic file is the source for its stories/tasks; requirements remain owned by `02-requirements.md` and API behavior by `docs/backend/API_DETAILS.md`.

## Epics

| ID | Epic | Priority | Dependencies | Status | Primary refs | Open decisions |
|---|---|---|---|---|---|---|
| [EPIC-01](EPIC-01-foundation-and-delivery.md) | Foundation & Delivery | P0 | None | Planned — not started | NFR-6, NFR-7, NFR-10 | Q-04; TECH_STACK |
| [EPIC-02](EPIC-02-authentication-and-authorization.md) | Authentication & Authorization | P0 | EPIC-01 | Planned — not started | FR-2, NFR-1 | Q-03, Q-05, Q-13 |
| [EPIC-03](EPIC-03-catalog-domain-and-sample-data.md) | Catalog Domain & Sample Data | P0 | EPIC-01, EPIC-02 | Planned — not started | FR-1.3, FR-3.2, NFR-11 | Q-01, Q-11 |
| [EPIC-04](EPIC-04-submission-approval-workflow.md) | Submission & Approval Workflow | P0 | EPIC-02, EPIC-03 | Planned — not started | FR-3 | Q-05, Q-09, Q-11 |
| [EPIC-05](EPIC-05-search-and-availability.md) | Search & Availability | P0 | EPIC-03, EPIC-04 | Planned — not started | FR-1.1, FR-1.2 | Q-01, Q-07 |
| [EPIC-06](EPIC-06-seat-hold-and-booking-core.md) | Seat Hold & Booking Core | P0 | EPIC-03, EPIC-05 | Planned — not started | FR-4.1, FR-4.2, NFR-2 | Q-07, Q-11 |
| [EPIC-07](EPIC-07-payments-and-confirmation.md) | Payments & Confirmation | P0 | EPIC-06 | Planned — not started | FR-4.3, FR-4.4, NFR-3 | Q-02, Q-07 |
| [EPIC-08](EPIC-08-tickets-and-qr-verification.md) | Tickets & QR Verification | P1 | EPIC-07 | Planned — not started | FR-5, NFR-13 | Q-10 |
| [EPIC-09](EPIC-09-admin-back-office-and-policies.md) | Admin Back-Office & Policies | P1 | EPIC-02, EPIC-04, EPIC-07, EPIC-08 | Planned — not started | FR-7 | Q-06, Q-13 |
| [EPIC-10](EPIC-10-passenger-self-service-and-refunds.md) | Passenger Self-Service & Refunds | P1 | EPIC-07, EPIC-08, EPIC-09 | Planned — not started | FR-6, FR-7 | Q-06, Q-12, Q-13 |
| [EPIC-11](EPIC-11-operator-operations.md) | Operator Operations | P1 | EPIC-03, EPIC-04, EPIC-07, EPIC-08 | Planned — not started | FR-8 | Q-05, Q-13 |
| [EPIC-12](EPIC-12-hardening-and-deployment.md) | Hardening & Deployment | P1 | All prior Epics | Planned — not started | NFR-1, NFR-4–10 | Q-04, Q-07, Q-08 |

## Delivery sequence
1. **EPIC-01 → EPIC-02 → EPIC-03**
2. **EPIC-04 → EPIC-05 → EPIC-06 → EPIC-07**
3. **EPIC-08 → EPIC-09 → EPIC-10**
4. **EPIC-11** after EPIC-04/07/08; **EPIC-12** last.

`EPIC-10` depends on `EPIC-09` for Admin-configured cancellation/refund policies. `EPIC-11` uses the QR verification delivered by `EPIC-08`; it does not duplicate that story.

## Coverage check
- Guest/Passenger flows: EPIC-02, 03, 05, 06, 07, 08, 10.
- Operator flows: EPIC-02, 04, 08, 11.
- Admin flows: EPIC-02, 04, 09, 10.
- Cross-cutting quality/deploy: EPIC-01, 12.
