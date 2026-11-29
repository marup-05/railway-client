# 02 — Requirements

## Legend
- `FR` = functional requirement; `NFR` = non-functional requirement.
- **Proposed** = architect suggestion, not sponsor-approved.
- `[OPEN Q-nn]` = decision required; see `06-risks-and-open-questions.md`.
- Approval rule: a requirement becomes binding only when its linked question is closed.

## Functional requirements (proposed)

### FR-1 — Catalog & search
| ID | Requirement | Depends on |
|---|---|---|
| FR-1.1 | Present a browsable station catalog. | Q-05 |
| FR-1.2 | Search journeys by origin, destination and travel date. | Q-05, Q-09 |
| FR-1.3 | Show available classes, fares and remaining seat counts. | Q-05, Q-09 |

### FR-2 — Identity & access
| ID | Requirement | Depends on |
|---|---|---|
| FR-2.1 | Register a passenger account. | Q-03, Q-06 |
| FR-2.2 | Log in / log out with session or token handling. | Q-03, Q-06, Q-11 |
| FR-2.3 | Password reset / recovery (proposed, not assumed). | Q-06, Q-10 |

### FR-3 — Booking creation
| ID | Requirement | Depends on |
|---|---|---|
| FR-3.1 | Select journey, class and passenger details. | Q-09 |
| FR-3.2 | Acquire a time-limited seat hold. | Q-09, NFR-2 |
| FR-3.3 | Confirm a hold into a booking with a unique reference. | Q-09 |
| FR-3.4 | Generate a customer-facing ticket artifact. | Q-09 |

### FR-4 — Booking management
| ID | Requirement | Depends on |
|---|---|---|
| FR-4.1 | List and view the customer's own bookings and tickets. | Q-03 |
| FR-4.2 | Cancel a booking according to approved rules. | Q-09, FR-5 |

### FR-5 — Payments & refunds (conditional)
| ID | Requirement | Depends on |
|---|---|---|
| FR-5.1 | If in scope: initiate, confirm and record payment status. | Q-02, Q-11 |
| FR-5.2 | If in scope: refund on an eligible cancellation. | Q-02, Q-09 |

### FR-6 — Notifications (conditional)
| ID | Requirement | Depends on |
|---|---|---|
| FR-6.1 | Send booking confirmation / cancellation notice on approved channel(s). | Q-10, Q-11 |

### FR-7 — Back-office administration
| ID | Requirement | Depends on |
|---|---|---|
| FR-7.1 | Create and update stations, trains, schedules and inventory. | Q-03, Q-05 |
| FR-7.2 | Configure fare, seat-class and cancellation rules. | Q-09 |
| FR-7.3 | View bookings subject to role permissions. | Q-03 |

### FR-8 — Audit & support (conditional)
| ID | Requirement | Depends on |
|---|---|---|
| FR-8.1 | Record privileged/administrative actions. | Q-03, Q-06 |

## Non-functional requirements (proposed)

| ID | Area | Proposed requirement | Target / decision |
|---|---|---|---|
| NFR-1 | Security | Authenticate and authorize by role; validate all input; protect secrets; avoid common web vulnerabilities. | Baseline only; compliance scope `[OPEN Q-06]` |
| NFR-2 | Concurrency | Seat allocation must prevent oversell under concurrent requests; holds expire deterministically. | Mechanism TBD `[OPEN Q-01, Q-09]` |
| NFR-3 | Reliability | Confirmation and cancellation are idempotent; failures leave consistent state. | `[OPEN Q-07]` |
| NFR-4 | Performance | Search and confirmation latency within agreed limits. | No numbers yet `[OPEN Q-07]` |
| NFR-5 | Availability / DR | Availability target, backup and recovery objectives defined. | No numbers yet `[OPEN Q-07]` |
| NFR-6 | Observability | Structured logs, health endpoint, basic metrics/error tracking. | Detail `[OPEN Q-04]` |
| NFR-7 | Maintainability | Modular boundaries, automated tests, documented setup and decisions. | Portfolio objective |
| NFR-8 | Privacy | PII handling, retention and redaction defined before real data is used. | `[OPEN Q-06]` |
| NFR-9 | Accessibility / i18n | Standards and locales defined. | `[OPEN Q-08]` |
| NFR-10 | Deployability | Repeatable build and run in the declared target environment. | `[OPEN Q-04]` |

## Traceability (proposed)

| Requirement | Workflow / journey | Detail |
|---|---|---|
| FR-1, FR-3 | J-1, W-1 | `04-user-workflows.md` |
| FR-4, FR-5 | J-2, W-2 | `04-user-workflows.md` |
| FR-7 | J-3 | `04-user-workflows.md` |
| FR-2, FR-8 | W-3 | `04-user-workflows.md` |
