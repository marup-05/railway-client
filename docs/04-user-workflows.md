# 04 — User Workflows

## Status
Flows derived from the FR IDs in `02-requirements.md`. Tagged items are unresolved and tracked in `06-risks-and-open-questions.md`.

## User journeys

### J-1 — Guest browse schedules
**Preconditions**: at least one Approved schedule/fare exists; sample data is labeled as sample `[OPEN Q-01]`.

1. Guest searches trains and views schedules (FR-1.1).
2. System shows only Approved schedules/fares (FR-1.2, FR-3.6).
3. Guest may view availability but must log in before booking (FR-2.3).

### J-2 — Passenger search, hold, pay, ticket
**Preconditions**: Passenger authenticated via email/password or Google Login; no email verification step (FR-2.1).

1. Passenger searches an Approved schedule and selects coach, seat(s) and class/fare (FR-1.2, FR-4.1).
2. System holds the selected seats for **exactly 10 minutes**; double booking is prevented (FR-4.2, W-1).
3. Passenger initiates SSLCommerz Sandbox payment (FR-4.3).
4. Server verifies the payment response with SSLCommerz; frontend success is never trusted (FR-4.3, W-2).
5. On verified payment only, booking is confirmed and a unique Booking ID is assigned (FR-4.4).
6. Passenger downloads the PDF ticket with secure QR (FR-5.1, FR-5.2, W-6).

**Alternatives**: hold expires → seats released; seat already taken → selection rejected; payment cancelled/declined or verification fails → no confirmation and no ticket.

### J-3 — Passenger history & cancellation
1. Passenger views own booking history/status (FR-6.1).
2. Passenger requests cancellation; system evaluates Admin-configured policy, not a hardcoded rule (FR-6.2, FR-7.2, `[OPEN Q-06]`).
3. Refund status is shown where SSLCommerz supports the configured policy (FR-6.2, `[OPEN Q-12]`).

### J-4 — Operator create/submit resources
1. Operator authenticates and creates trains, coaches, coach-specific seat layouts, seat classes, schedules and fare proposals (FR-3.1, FR-3.5).
2. New items start as Draft; submission moves them to Pending Approval (FR-3.3).
3. Rejected items can be edited and resubmitted (FR-3.3, `[OPEN Q-09]`).
4. Operator touches only own resources unless authorized `[OPEN Q-05]`.

### J-5 — Admin review submissions
1. Admin reviews Pending Approval submissions (FR-3.4).
2. Approval makes the item public/bookable; rejection returns it to Rejected (FR-3.3, FR-3.6).
3. Only Approved schedules/fares appear in J-1/J-2.

### J-6 — Operator operations & QR verification
1. Operator manages seat availability and authorized bookings (FR-8.1).
2. Operator views relevant passenger details (FR-8.2, `[OPEN Q-13]`).
3. Operator verifies a presented ticket QR (FR-8.3, `[OPEN Q-10]`).

### J-7 — Admin management
1. Admin manages users, bookings, payments, system settings and cancellation/refund policies (FR-7.1, FR-7.2).
2. Admin configures cancellation windows/refund percentages; no fixed values are assumed `[OPEN Q-06]`.

## System workflows

### W-1 — Seat hold & double-booking prevention
1. Selection request arrives with schedule, coach, seat(s) and fare/class.
2. Inventory is checked atomically and a hold is recorded with a 10-minute lifetime (NFR-2).
3. On expiry, held seats are released automatically; on confirmation, hold becomes part of the booking.
4. Concurrent requests for the same seat cannot both succeed.

**Edge cases**: simultaneous selection of the last seat; expiry during payment; duplicate confirmation; retry after provider timeout. Implementation mechanism is open `[OPEN Q-07, Q-11]`.

### W-2 — SSLCommerz verification & confirmation
1. Payment is initiated server-side against SSLCommerz Sandbox (FR-4.3).
2. Provider result/callback is received; server performs verification (NFR-1, NFR-3).
3. Only a verified result confirms the booking and assigns the Booking ID (FR-4.4).
4. Live mode is a later configuration change, not an MVP default `[OPEN Q-02]`.

### W-3 — Authentication & RBAC
1. Credentials or Google Login are validated; password hashing and secure sessions are used (FR-2.1, NFR-1).
2. Role claims and ownership checks gate API access (FR-2.2, `03-user-roles.md`).
3. Email verification and all email/SMS/in-app notifications are absent by design.

### W-4 — Approval lifecycle
1. Operator creates Draft → submits Pending Approval (FR-3.3).
2. Admin approves → Approved, or rejects → Rejected (FR-3.4).
3. Rejected items may be edited and resubmitted; only Approved is exposed publicly `[OPEN Q-09]`.

### W-5 — Cancellation/refund
1. Request is validated for ownership and Admin-configured eligibility (FR-6.2, FR-7.2).
2. Refund percentage/window comes from configuration; no value is hardcoded `[OPEN Q-06]`.
3. Refund execution and status depend on SSLCommerz capability `[OPEN Q-12]`.

### W-6 — PDF ticket & QR verification
1. Confirmed booking renders a PDF with unique Booking ID and secure QR (FR-5.1, FR-5.2).
2. Operator verification reads the QR and resolves the booking/server state `[OPEN Q-10]`.

## State models

### Submission states (confirmed)
| State | Meaning | Exit triggers |
|---|---|---|
| Draft | Operator is editing; not public. | Submit for approval. |
| Pending Approval | Awaiting Admin decision. | Approve / Reject. |
| Approved | Public and bookable. | Re-approval rules `[OPEN Q-09]`. |
| Rejected | Returned to Operator. | Edit and resubmit. |

### Booking/payment technical states (implementation-oriented labels)
| State | Meaning | Exit triggers |
|---|---|---|
| HOLD_ACTIVE | Seats held for 10 minutes. | Confirm / expiry / release. |
| PAYMENT_INITIATED | Sandbox session started. | Provider result / timeout. |
| AWAITING_VERIFICATION | Provider result received; server verifying. | Verified / failed. |
| CONFIRMED | Verified; Booking ID assigned. | Cancellation request. |
| HOLD_EXPIRED | 10-minute hold lapsed. | Terminal. |
| PAYMENT_FAILED | Verification failed or payment declined. | Retry / terminal. |
| CANCELLATION_REQUESTED | Pending policy/provider evaluation. | Cancel confirmed / rejected. |
| CANCELLED | Cancelled under configured policy. | Terminal. |
| REFUND_PENDING / REFUNDED / REFUND_UNAVAILABLE | Provider/policy-dependent outcome. | Terminal/provider update. |

These labels are design aids; only the submission states above are sponsor-defined.
