# EPIC-06 — Seat Hold & Booking Core

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | EPIC-03, EPIC-05 |
| Primary refs | FR-4.1, FR-4.2, NFR-2; `backend/BACKEND_WORKFLOWS.md` Seat Reservation |
| Open decisions | Q-07, Q-11 |

## Goal
Implement seat selection holds with an exact 10-minute lifetime, automatic release, and double-booking prevention.

## Business value
Protects inventory integrity and ensures concurrent passengers cannot purchase the same seat.

## Scope
- Create/read/cancel hold endpoints.
- Atomic availability check and hold persistence.
- Automatic expiry/release.
- Ownership checks and error states.
- Concurrency and expiry tests.

## Out of scope
- Payment initiation/verification (EPIC-07).
- Confirmed bookings/Booking ID (EPIC-07).
- PDF/QR tickets (EPIC-08).
- Operator availability management (EPIC-11).

## User Stories

### US-06-01 — Create 10-minute seat hold
**Acceptance criteria**
- Passenger or authorized Operator can hold selected seats on an Approved schedule/fare.
- Hold expires exactly 10 minutes after creation.
- Concurrent attempts for the same seat cannot both succeed.
- Invalid/unapproved selection returns `400`/`422`; taken seats return `409`.

**Tasks**
- T-06-01-1 Define reservation request/response contract.
- T-06-01-2 Implement atomic availability check and hold creation.
- T-06-01-3 Set exact 10-minute expiry.
- T-06-01-4 Add ownership/approved-only checks.
- T-06-01-5 Add contention tests.

### US-06-02 — Read and release hold
**Acceptance criteria**
- Owner/authorized Operator can read hold state and expiry.
- Owner/authorized Operator can release a hold early.
- Releasing makes seats available again.
- Non-owner access returns `403`; missing hold returns `404`.

**Tasks**
- T-06-02-1 Implement hold detail query.
- T-06-02-2 Implement early release.
- T-06-02-3 Add ownership/not-found tests.

### US-06-03 — Automatic hold expiry
**Acceptance criteria**
- Expired holds release seats without manual intervention.
- Seats become bookable again after expiry.
- Expiry never releases seats already included in a confirmed booking.
- Expiry mechanism is documented and testable.

**Tasks**
- T-06-03-1 Select expiry mechanism (decision-gated Q-07/Q-04).
- T-06-03-2 Implement expiry/release processing.
- T-06-03-3 Add clock/expiry boundary tests.
- T-06-03-4 Document operational behavior.

### US-06-04 — Concurrency and double-booking test suite
**Acceptance criteria**
- Tests cover last-seat contention, duplicate requests, and expiry during checkout.
- No test produces two active holds/bookings for the same seat.
- Failures are deterministic and leave inventory readable.

**Tasks**
- T-06-04-1 Add concurrent reservation tests.
- T-06-04-2 Add duplicate/retry tests.
- T-06-04-3 Add expiry-during-payment simulation.

## Risks
- No numeric concurrency target exists `[OPEN Q-07]`.
- Seat/layout representation is unresolved `[OPEN Q-11]`.
- Hosting choice may affect background expiry processing `[OPEN Q-04]`.
