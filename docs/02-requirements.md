# 02 — Requirements

## Legend
- `FR` = functional requirement; `NFR` = non-functional requirement.
- Requirements below reflect the sponsor brief unless tagged `[OPEN Q-nn]` (see `06-risks-and-open-questions.md`).
- No business-rule values are invented; Admin-configured values remain configuration, not documentation defaults.

## Strict exclusions
These must **not** be included or integrated anywhere in the system:
- Stripe.
- Resend, Nodemailer, SMTP, or any email service.
- Email verification or booking emails.
- SMS, in-app notifications, or any notification system.
Email/password and Google Login are identity mechanisms only; they do not imply email messaging.

## Functional requirements

### FR-1 — Public catalog & search
| ID | Requirement | Open detail |
|---|---|---|
| FR-1.1 | Guests and authenticated users can search trains and view schedules. | — |
| FR-1.2 | Public results expose only Approved schedules and fares. | — |
| FR-1.3 | Availability is read from MongoDB. Sample data must be visibly labeled as sample, never as live official availability; no official Bangladesh Railway API is assumed. | `[OPEN Q-01]` |

### FR-2 — Identity & access
| ID | Requirement | Open detail |
|---|---|---|
| FR-2.1 | Users register/login with email/password or Google Login. Email verification is not required. | — |
| FR-2.2 | APIs are protected with RBAC, secure sessions, ownership checks and server-side validation. | `[OPEN Q-05, Q-13]` |
| FR-2.3 | Authentication is required before booking; Guests remain read-only. | — |

### FR-3 — Operator submissions & Admin approval
| ID | Requirement | Open detail |
|---|---|---|
| FR-3.1 | Operator creates trains, coaches, coach-specific seat layouts, seat classes, schedules and fare proposals. | `[OPEN Q-11]` |
| FR-3.2 | Persist train, station, route, coach, seat, seat class, schedule, fare and availability in MongoDB. | — |
| FR-3.3 | Submission statuses are Draft, Pending Approval, Approved, Rejected. Rejected items can be edited and resubmitted. | `[OPEN Q-09]` |
| FR-3.4 | Admin reviews and approves/rejects Pending Approval submissions. | — |
| FR-3.5 | Operators manage only their own resources unless authorized. | `[OPEN Q-05]` |
| FR-3.6 | Only Approved schedules and fares are bookable. | — |

### FR-4 — Booking, hold & payment
| ID | Requirement | Open detail |
|---|---|---|
| FR-4.1 | Passenger selects an approved schedule, coach, seat(s) and class/fare. | `[OPEN Q-11]` |
| FR-4.2 | Selected seats are held for **exactly 10 minutes** during pending payment, released automatically on expiry, and double booking is prevented. | `[OPEN Q-11]` |
| FR-4.3 | Payment uses SSLCommerz Sandbox first; Live is a later change. Booking is confirmed only after **server-side SSLCommerz verification**; frontend success alone is never trusted. | `[OPEN Q-02]` |
| FR-4.4 | A unique Booking ID is generated on confirmation. | — |

### FR-5 — Ticketing & QR verification
| ID | Requirement | Open detail |
|---|---|---|
| FR-5.1 | Passenger can download a PDF ticket containing the unique Booking ID. | `[OPEN Q-10]` |
| FR-5.2 | Ticket carries a secure QR used for verification; Operator can verify QR tickets. | `[OPEN Q-10]` |

### FR-6 — Passenger self-service
| ID | Requirement | Open detail |
|---|---|---|
| FR-6.1 | Passenger views booking history and status. | — |
| FR-6.2 | Passenger requests cancellation and checks refund status. Eligibility and amounts follow Admin-configured policy and SSLCommerz support; no fixed values are assumed. | `[OPEN Q-06, Q-12]` |

### FR-7 — Admin management
| ID | Requirement | Open detail |
|---|---|---|
| FR-7.1 | Admin manages users, bookings, payments, system settings, and cancellation/refund policies. | `[OPEN Q-13]` |
| FR-7.2 | Admin configures cancellation windows and refund percentages. Values are not predefined in this blueprint. | `[OPEN Q-06]` |
| FR-7.3 | Admin reviews/approves/rejects Operator submissions (enforced in FR-3.4). | — |

### FR-8 — Operator operations
| ID | Requirement | Open detail |
|---|---|---|
| FR-8.1 | Operator manages seat availability and authorized bookings. | `[OPEN Q-05]` |
| FR-8.2 | Operator views relevant passenger details. | `[OPEN Q-13]` |
| FR-8.3 | Operator verifies QR tickets. | `[OPEN Q-10]` |

## Non-functional requirements

| ID | Area | Requirement | Open detail |
|---|---|---|---|
| NFR-1 | Security | Password hashing, Google OAuth, RBAC, protected APIs, server-side validation, secure sessions, ownership checks, server-side payment verification. Email verification excluded. | `[OPEN Q-13]` |
| NFR-2 | Concurrency/integrity | Exactly 10-minute hold, automatic release, no double booking. Implementation mechanism is not prescribed. | `[OPEN Q-07, Q-11]` |
| NFR-3 | Reliability | Payment verification, confirmation and cancellation are idempotent; failures leave consistent state. | — |
| NFR-4 | Performance | Latency/throughput targets to be agreed. | `[OPEN Q-07]` |
| NFR-5 | Availability/DR | Availability, backup and recovery targets to be agreed. | `[OPEN Q-07]` |
| NFR-6 | Observability | Structured logs, health endpoint, basic metrics/error tracking. | `[OPEN Q-04]` |
| NFR-7 | Maintainability | Modular boundaries, automated tests, documented setup and decisions. | — |
| NFR-8 | Privacy | Operator sees only relevant passenger details; retention/redaction rules to be agreed. | `[OPEN Q-13]` |
| NFR-9 | Accessibility | English only is confirmed; accessibility standard/scope to be agreed. | `[OPEN Q-08]` |
| NFR-10 | Deployability | Repeatable build/run on Vercel, Render and MongoDB Atlas. | `[OPEN Q-04]` |
| NFR-11 | Data provenance | No official railway API assumed; sample data labeled as sample. | `[OPEN Q-01]` |
| NFR-12 | Payment mode | Sandbox first, Live later under agreed criteria. | `[OPEN Q-02]` |
| NFR-13 | Ticket integrity | PDF ticket with unique Booking ID and secure QR verification. | `[OPEN Q-10]` |

## Traceability

| Requirement | Workflow / journey | Detail |
|---|---|---|
| FR-1 | J-1 | `04-user-workflows.md` |
| FR-2 | W-3 | `04-user-workflows.md` |
| FR-3 | J-4, J-5, W-4 | `04-user-workflows.md` |
| FR-4 | J-2, W-1, W-2 | `04-user-workflows.md` |
| FR-5 | J-2, J-6, W-6 | `04-user-workflows.md` |
| FR-6 | J-3, W-5 | `04-user-workflows.md` |
| FR-7 | J-7 | `04-user-workflows.md` |
| FR-8 | J-6, W-6 | `04-user-workflows.md` |
