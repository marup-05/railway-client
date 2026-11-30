# 05 — MVP Scope

## MVP thesis
Deliver a Sandbox-first system covering the full booking loop, Operator submission/Admin approval workflow, PDF/QR ticketing, and role-based management. No notification or email capability is part of the product.

## In scope (MVP)

| ID | Capability | FR ref | Notes |
|---|---|---|---|
| M0-1 | Guest train search and schedule viewing; only Approved data; sample data labeled | FR-1 | `[OPEN Q-01]` |
| M0-2 | Email/password + Google Login; RBAC; protected APIs; no email verification | FR-2 | `[OPEN Q-03, Q-13]` |
| M0-3 | Operator create/submit catalog resources; Admin approve/reject; status lifecycle | FR-3 | `[OPEN Q-05, Q-09, Q-11]` |
| M0-4 | Passenger coach/seat selection; exactly 10-minute hold; no double booking | FR-4.1–4.2 | `[OPEN Q-11]` |
| M0-5 | SSLCommerz Sandbox payment with server-side verification; unique Booking ID | FR-4.3–4.4 | `[OPEN Q-02]` |
| M0-6 | PDF ticket with QR; Operator QR verification | FR-5 | `[OPEN Q-10]` |
| M0-7 | Passenger history, cancellation request, refund status | FR-6 | `[OPEN Q-06, Q-12]` |
| M0-8 | Admin user/booking/payment/settings/policy management | FR-7 | `[OPEN Q-13]` |
| M0-9 | Operator seat availability, authorized bookings, passenger detail view | FR-8 | `[OPEN Q-05]` |
| M0-10 | MongoDB persistence for all specified domain data; Vercel/Render/Atlas deploy path; tests and health/log basics | FR-3.2, NFR-6/7/10 | `[OPEN Q-04, Q-07]` |

## Explicitly out of scope
See `02-requirements.md` §Strict exclusions: Stripe; Resend/Nodemailer/SMTP/any email service; email verification; booking emails; SMS; in-app notifications; notification systems. These are not "deferred" — they are excluded entirely.

Additional deferrals:
| Capability | Reason |
|---|---|
| SSLCommerz Live mode | Sandbox first; enablement criteria pending `[OPEN Q-02]` |
| Official railway API integration | Explicitly not assumed; sample data only `[OPEN Q-01]` |
| Numeric NFR/accessibility commitments | Targets pending `[OPEN Q-07, Q-08]` |
| Expanded admin user operations beyond confirmed scope | Boundaries pending `[OPEN Q-13]` |

## Proposed MVP exit criteria
- Guest can search/view schedules; only Approved schedules/fares are visible; sample data is clearly labeled.
- Passenger can log in via both methods, hold seats for exactly 10 minutes, pay in Sandbox, and receive confirmation only after server verification.
- Double-booking and hold-expiry behavior are covered by automated tests.
- Operator submissions traverse Draft → Pending Approval → Approved/Rejected; only Approved items are bookable.
- PDF ticket with unique Booking ID and QR is downloadable and verifiable by Operator.
- Cancellation/refund behavior follows Admin-configured values and SSLCommerz support; no hardcoded window/percentage exists.
- RBAC, ownership checks, protected APIs, validation and secure sessions are verified; no excluded integration is present.
- Numeric NFR/accessibility targets, once defined, are met `[OPEN Q-07, Q-08]`.

## Future enhancements (candidate backlog)
| Priority | Enhancement | Depends on |
|---|---|---|
| P1 | SSLCommerz Live enablement | Q-02 |
| P1 | Refund capability expansion/status mapping | Q-12 |
| P2 | Expanded labeled sample dataset | Q-01 |
| P2 | QR/PDF template and verification hardening | Q-10 |
| P2 | Admin user-management operations beyond MVP | Q-13 |
| P3 | Accessibility and NFR hardening beyond baseline | Q-07, Q-08 |

Priorities are proposed; no dates are implied until `[OPEN Q-14]` is answered.
