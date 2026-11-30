# EPIC-11 — Operator Operations

| Field | Value |
|---|---|
| Priority | P1 |
| Status | Planned — not started |
| Dependencies | EPIC-03, EPIC-04, EPIC-07, EPIC-08 |
| Primary refs | FR-8; `backend/API_DETAILS.md` Operator Operations |
| Open decisions | Q-05, Q-11, Q-13 |

## Goal
Provide Operators with availability management, authorized booking visibility, relevant passenger details, and an operational dashboard.

## Business value
Lets Operators run their inventory and support passengers without granting Admin-level control.

## Scope
- Read/update seat availability for own/authorized resources.
- List/read authorized bookings.
- View relevant passenger details only.
- Operator dashboard.
- QR verification is delivered in EPIC-08 and reused here.

## Out of scope
- Catalog submission/approval (EPIC-04).
- QR verification implementation (EPIC-08).
- Admin policies/users/payments (EPIC-09/10).
- Cross-Operator access without authorization.

## User Stories

### US-11-01 — Manage seat availability
**Acceptance criteria**
- Operator can read/update availability only for own/authorized resources.
- Invalid availability updates return `400`/`422`.
- Non-owned resources return `403`.
- Updates do not bypass approved-only booking rules.

**Tasks**
- T-11-01-1 Implement availability read/update.
- T-11-01-2 Apply ownership/authorized checks (decision-gated Q-05).
- T-11-01-3 Add validation/forbidden tests.

### US-11-02 — View authorized bookings
**Acceptance criteria**
- Operator sees only own/authorized bookings.
- Booking detail is read-only unless a resolved rule permits otherwise.
- Non-authorized booking access returns `403`.
- Results support operational filtering by schedule/status.

**Tasks**
- T-11-02-1 Implement authorized booking list/detail.
- T-11-02-2 Apply ownership checks.
- T-11-02-3 Add cross-Operator tests.

### US-11-03 — View relevant passenger details
**Acceptance criteria**
- Operator sees only the resolved "relevant" passenger fields.
- Unauthorized booking/resource access returns `403`.
- No unnecessary PII is returned.
- Field set is documented before implementation.

**Tasks**
- T-11-03-1 Define relevant fields (decision-gated Q-13).
- T-11-03-2 Implement passenger-detail query/redaction.
- T-11-03-3 Add PII/authorization tests.

### US-11-04 — Operator dashboard
**Acceptance criteria**
- Dashboard summarizes own submissions/availability/bookings.
- Only Operator can access it.
- No cross-Operator or Admin-only data is included.

**Tasks**
- T-11-04-1 Define dashboard fields.
- T-11-04-2 Implement aggregation.
- T-11-04-3 Add role/data-scope tests.

## Risks
- Authorized exception model is unresolved `[OPEN Q-05]`.
- Relevant passenger fields are unresolved `[OPEN Q-13]`.
- Availability model depends on seat/layout decisions `[OPEN Q-11]`.
