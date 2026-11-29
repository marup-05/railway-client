# 04 — User Workflows

## Status
Proposed flows derived from the FR IDs in `02-requirements.md`. Conditional steps are tagged `[OPEN Q-nn]`.

## User journeys

### J-1 — Search & book (Passenger; Guest variant conditional `[OPEN Q-03]`)
**Preconditions**: catalog/inventory available `[OPEN Q-05]`; booking rules defined `[OPEN Q-09]`.

1. User enters origin, destination and travel date (FR-1.2).
2. System returns journeys with availability and fare (FR-1.3).
3. User selects journey and class (FR-3.1).
4. System creates a short-lived hold (FR-3.2, W-1).
5. User submits passenger details (FR-3.1).
6. If payments are in scope, system collects/confirms payment (FR-5.1) `[OPEN Q-02]`.
7. System confirms booking and issues a reference/ticket artifact (FR-3.3, FR-3.4).
8. Notification is sent if enabled (FR-6.1) `[OPEN Q-10]`.

**Alternatives**: no results; seats exhausted; hold expired; validation failure; payment declined; confirmation failure → no booking and no charge.

### J-2 — View & cancel own booking
1. User authenticates (FR-2.2) or supplies a reference if guest access is allowed `[OPEN Q-03]`.
2. System lists eligible bookings (FR-4.1).
3. User requests cancellation; system checks approved rules (FR-4.2, `[OPEN Q-09]`).
4. If refunds exist, system completes/steps W-2 (FR-5.2) `[OPEN Q-02]`.
5. Booking state transitions to `CANCELLED` and a notice is sent if enabled (FR-6.1).

### J-3 — Admin manage inventory
1. Admin authenticates with P5/P6 `[OPEN Q-03]`.
2. Admin creates/updates stations, trains, schedules and inventory (FR-7.1).
3. Admin configures fare, class and cancellation rules (FR-7.2) `[OPEN Q-09]`.
4. System records privileged actions if audit is required (FR-8.1) `[OPEN Q-06]`.

### J-4 — Staff assisted booking (conditional `[OPEN Q-03]`)
1. Staff authenticates with P10.
2. Staff searches and holds inventory on behalf of a passenger (FR-1, FR-3).
3. Ownership/assignment is recorded; confirmation follows J-1 steps 5–8.

## System workflows

### W-1 — Seat hold & confirmation (concurrency-critical)
1. Request arrives with journey and class.
2. System checks inventory atomically and records a hold with a TTL (NFR-2, `[OPEN Q-09]`).
3. Confirmation promotes the hold to a booking, or returns a conflict if the hold expired/was taken.
4. On success, persist booking + ticket; on failure, release the hold.

**Edge cases**: simultaneous holds on the last seat; process crash between hold and confirm; duplicate confirm request (idempotency, NFR-3); clock skew affecting TTL `[OPEN Q-09]`.

### W-2 — Cancellation / refund (conditional `[OPEN Q-02]`)
1. Cancellation request validated against rules and ownership (FR-4.2).
2. If eligible, refund is initiated and recorded (FR-5.2).
3. Provider callback/webhook reconciles final state `[OPEN Q-11]`.
4. Booking becomes `CANCELLED`; failure paths remain explicit and auditable.

### W-3 — Authentication & session
1. Credentials or chosen identity mechanism are validated (FR-2.2) `[OPEN Q-11]`.
2. Role claims are attached for authorization (`03-user-roles.md`).
3. Session/token expiry and revocation follow decisions in `[OPEN Q-06]`.

## Booking state model (proposed)

| State | Meaning | Exit triggers |
|---|---|---|
| DRAFT | Details being entered. | Submit / abandon. |
| HELD | Seats temporarily reserved. | Confirm / expiry / release. |
| CONFIRMED | Booking finalized. | Cancel / refund path. |
| CANCELLED | Cancelled under approved rules. | Terminal. |
| EXPIRED | Hold timed out. | Terminal. |
| FAILED | Confirmation or payment failed. | Retry / terminal. |

State transitions depend on `[OPEN Q-02, Q-09]`.
