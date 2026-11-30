# EPIC-07 — Payments & Confirmation

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | EPIC-06 |
| Primary refs | FR-4.3, FR-4.4, NFR-3; `backend/BACKEND_WORKFLOWS.md` Payment |
| Open decisions | Q-02, Q-07; SSLCommerz adapter in `TECH_STACK.md` |

## Goal
Integrate SSLCommerz Sandbox and confirm bookings only after server-side payment verification.

## Business value
Prevents unpaid or frontend-spoofed confirmations and enables the core revenue path.

## Scope
- Payment initiation from an active hold.
- Server-side SSLCommerz verification via callback and verify endpoint.
- Idempotent confirmation and failure handling.
- Unique Booking ID assignment on verified payment.
- Sandbox-only mode.

## Out of scope
- Live SSLCommerz mode (future).
- PDF/QR ticket generation (EPIC-08).
- Refunds (EPIC-10).
- Email/SMS receipts (excluded).

## User Stories

### US-07-01 — Initiate Sandbox payment from a hold
**Acceptance criteria**
- Active hold is required; expired/missing hold returns `409`/`404`.
- Server creates payment/pending booking state and returns provider handoff data.
- Frontend never receives authority to mark payment successful.
- Sandbox mode is used; Live is unavailable.

**Tasks**
- T-07-01-1 Define payment initiation contract.
- T-07-01-2 Validate hold and create payment/pending booking.
- T-07-01-3 Integrate SSLCommerz Sandbox initiation (decision-gated Q-02).
- T-07-01-4 Add failure/expiry tests.

### US-07-02 — Server-verified provider callback
**Acceptance criteria**
- Callback is accepted only after server verification with SSLCommerz.
- Duplicate callbacks are idempotent and do not duplicate bookings.
- Unverified/mismatched results do not confirm a booking.
- Response is `202`/`422`/`502` as appropriate.

**Tasks**
- T-07-02-1 Implement callback endpoint and provider verification.
- T-07-02-2 Match booking/amount/provider references.
- T-07-02-3 Implement idempotency strategy (decision-gated).
- T-07-02-4 Add replay/mismatch tests.

### US-07-03 — Verify and status endpoints
**Acceptance criteria**
- Authorized owner can trigger verification after returning from payment.
- Payment status is readable by owner/Admin/authorized Operator.
- Retries are safe and return consistent state.
- Unauthorized access returns `403`.

**Tasks**
- T-07-03-1 Implement verify endpoint.
- T-07-03-2 Implement payment status query.
- T-07-03-3 Add ownership/idempotency tests.

### US-07-04 — Confirm booking and assign Booking ID
**Acceptance criteria**
- Only a verified payment transitions the booking to `CONFIRMED`.
- A unique Booking ID is assigned.
- Held seats become booked and cannot be sold again.
- Failed verification releases the hold where applicable.

**Tasks**
- T-07-04-1 Implement confirmation transaction/service.
- T-07-04-2 Implement unique Booking ID generation.
- T-07-04-3 Convert held seats to booked state.
- T-07-04-4 Add success/failure state tests.

### US-07-05 — Payment failure and provider-unavailable handling
**Acceptance criteria**
- Declined/cancelled/abandoned payments do not create confirmed bookings.
- Provider outage returns `502`/`504` and leaves recoverable state.
- No excluded payment provider is configured.

**Tasks**
- T-07-05-1 Implement failure classification.
- T-07-05-2 Implement recovery/retry behavior.
- T-07-05-3 Add provider-failure tests.
- T-07-05-4 Verify no Stripe dependency/configuration.

## Risks
- Sandbox credentials and adapter choice are unresolved `[OPEN Q-02]`.
- Retry/idempotency mechanism is undecided.
- Hosting may affect callbacks and pending-payment processing `[OPEN Q-04]`.
