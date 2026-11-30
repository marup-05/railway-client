# EPIC-10 — Passenger Self-Service & Refunds

| Field | Value |
|---|---|
| Priority | P1 |
| Status | Planned — not started |
| Dependencies | EPIC-07, EPIC-08, EPIC-09 |
| Primary refs | FR-6, FR-7; `backend/BACKEND_WORKFLOWS.md` Cancellation |
| Open decisions | Q-06, Q-12, Q-13 |

## Goal
Give passengers booking history, cancellation requests, refund status, and a dashboard; support Admin refund execution within policy/provider limits.

## Business value
Completes the post-purchase experience and makes refunds transparent without inventing fixed rules.

## Scope
- Passenger booking history/detail.
- Cancellation request using Admin-configured policy.
- Cancellation/refund status.
- Admin refund initiation/status where SSLCommerz supports it.
- Passenger dashboard.

## Out of scope
- Policy configuration (EPIC-09).
- Ticket generation/QR (EPIC-08).
- Email/SMS cancellation notices (excluded).
- Fixed refund percentages/windows.

## User Stories

### US-10-01 — Passenger booking history and detail
**Acceptance criteria**
- Passenger sees only own bookings.
- Booking detail shows status/payment summary permitted for Passengers.
- Other users' bookings return `403`/`404`.
- Empty history returns an empty-state response, not an error.

**Tasks**
- T-10-01-1 Implement own-booking list/detail.
- T-10-01-2 Apply ownership checks.
- T-10-01-3 Add empty/forbidden tests.

### US-10-02 — Cancellation request
**Acceptance criteria**
- Passenger can request cancellation for an eligible own booking.
- Eligibility uses the Admin-configured policy; no fixed values exist in code.
- Missing policy returns `422`; disallowed cancellation returns `422`/`409`.
- Request records cancellation state without invalid booking transitions.

**Tasks**
- T-10-02-1 Implement cancellation eligibility service.
- T-10-02-2 Integrate configured policy (decision-gated Q-06).
- T-10-02-3 Implement cancellation record/state.
- T-10-02-4 Add ownership/policy tests.

### US-10-03 — Cancellation and refund status
**Acceptance criteria**
- Passenger can read cancellation decision/status for own booking.
- Refund status reflects configured policy and SSLCommerz capability.
- Unsupported provider refund is shown as unavailable/pending, not invented as refunded.
- Unauthorized access returns `403`.

**Tasks**
- T-10-03-1 Implement cancellation status query.
- T-10-03-2 Implement refund-status mapping (decision-gated Q-12).
- T-10-03-3 Add provider-state tests.

### US-10-04 — Admin refund execution and status
**Acceptance criteria**
- Admin can initiate refund only when policy and provider allow.
- Refund requests are idempotent and linked to cancellation/payment.
- Unsupported/unknown provider capability returns a clear state.
- Non-Admin access returns `403`.

**Tasks**
- T-10-04-1 Implement refund initiation endpoint.
- T-10-04-2 Implement provider refund call/callback handling.
- T-10-04-3 Implement idempotency and status mapping.
- T-10-04-4 Add denied/unsupported tests.

### US-10-05 — Passenger dashboard
**Acceptance criteria**
- Passenger dashboard shows own booking/refund summaries.
- Only Passenger can access it.
- No cross-user data is included.

**Tasks**
- T-10-05-1 Define passenger summary fields.
- T-10-05-2 Implement aggregation.
- T-10-05-3 Add ownership/role tests.

## Risks
- Policy values and setup are unresolved `[OPEN Q-06]`.
- Refund support/status mapping is unresolved `[OPEN Q-12]`.
- Passenger-visible detail fields are unresolved `[OPEN Q-13]`.
