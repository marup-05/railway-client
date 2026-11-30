# EPIC-08 — Tickets & QR Verification

| Field | Value |
|---|---|
| Priority | P1 |
| Status | Planned — not started |
| Dependencies | EPIC-07 |
| Primary refs | FR-5, NFR-13; `backend/API_DETAILS.md` Tickets & QR |
| Open decisions | Q-10, Q-05 |

## Goal
Generate downloadable PDF tickets with the unique Booking ID and a secure QR, and enable server-side verification.

## Business value
Provides the passenger's usable travel document and a verifiable check-in mechanism for Operators.

## Scope
- PDF generation for confirmed bookings.
- Secure QR issuance/embedding.
- Authorized ticket download.
- Operator/Admin QR verification.
- Ticket records linked to bookings.

## Out of scope
- Booking/payment creation (EPIC-07).
- Operator dashboard/availability (EPIC-11).
- Email/PDF delivery (excluded).
- Offline verification unless resolved by Q-10.

## User Stories

### US-08-01 — Generate PDF ticket
**Acceptance criteria**
- Only a confirmed booking can produce a ticket.
- PDF contains the unique Booking ID and required ticket fields.
- Missing/unconfirmed booking returns `404`/`409`.
- Generation does not alter booking state.

**Tasks**
- T-08-01-1 Define ticket fields/template (decision-gated Q-10).
- T-08-01-2 Implement PDF renderer.
- T-08-01-3 Store ticket metadata linked to booking.
- T-08-01-4 Add confirmed/unconfirmed tests.

### US-08-02 — Secure QR issuance
**Acceptance criteria**
- QR is generated with the agreed secure payload/signing method.
- QR resolves to the correct booking via server verification.
- Tampered/unknown QR data is rejected.
- No client-only trust is used for validity.

**Tasks**
- T-08-02-1 Define QR payload/signing (decision-gated Q-10).
- T-08-02-2 Implement QR generation/embedding.
- T-08-02-3 Implement server-side resolver.
- T-08-02-4 Add tamper/unknown tests.

### US-08-03 — Authorized ticket download
**Acceptance criteria**
- Passenger owner can download their ticket.
- Authorized Operator/Admin access follows the resolved ownership rules.
- Non-owner access returns `403`; unknown booking returns `404`.
- Response is a valid PDF with appropriate headers.

**Tasks**
- T-08-03-1 Implement ticket download endpoint.
- T-08-03-2 Apply ownership/role checks.
- T-08-03-3 Add PDF response/authorization tests.

### US-08-04 — Operator QR verification
**Acceptance criteria**
- Operator can submit a QR/Booking ID for verification.
- Valid ticket returns booking verification data; invalid/tampered returns a clear invalid result.
- Unauthorized role returns `403`.
- Verification uses server-side booking/QR state.

**Tasks**
- T-08-04-1 Implement verification endpoint.
- T-08-04-2 Enforce Operator/Admin role per Q-10.
- T-08-04-3 Add valid/invalid/unauthorized tests.

### US-08-05 — Ticket consistency and repeat downloads
**Acceptance criteria**
- Repeated downloads do not create duplicate bookings or change Booking ID.
- Ticket data remains consistent with the confirmed booking.
- Cancelled/non-travel-valid bookings follow the resolved verification rule.

**Tasks**
- T-08-05-1 Make ticket generation/read repeat-safe.
- T-08-05-2 Add consistency tests across booking states.
- T-08-05-3 Document ticket state behavior.

## Risks
- QR payload, signing, offline mode, and PDF fields are unresolved `[OPEN Q-10]`.
- Operator/Admin verification scope is unresolved `[OPEN Q-10]`.
- Cross-Operator access depends on Q-05.
