# EPIC-05 — Search & Availability

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | EPIC-03, EPIC-04 |
| Primary refs | FR-1.1, FR-1.2; `backend/API_DETAILS.md` Public Catalog & Search |
| Open decisions | Q-01, Q-07 |

## Goal
Provide Guest/Passenger train search and approved schedule/fare/availability browsing.

## Business value
Turns the approved catalog into a discoverable journey-selection experience and the entry point to booking.

## Scope
- Search by origin, destination, and date.
- Approved-only filtering.
- Schedule, fare, and availability detail.
- Sample-data labeling and empty/validation states.

## Out of scope
- Seat selection and holds (EPIC-06).
- Booking/payment.
- Operator/Admin operations.
- Live official railway availability.

## User Stories

### US-05-01 — Search approved schedules
**Acceptance criteria**
- Guest and Passenger can submit origin/destination/date.
- Results include only Approved schedules/fares.
- No results returns a clear empty result, not fabricated data.
- Missing/invalid query fields return `400`.

**Tasks**
- T-05-01-1 Define search query validation.
- T-05-01-2 Implement approved-only search query.
- T-05-01-3 Implement empty/error responses.
- T-05-01-4 Add Guest/Passenger search tests.

### US-05-02 — Schedule, fare, and availability detail
**Acceptance criteria**
- Approved schedule detail, fares, and availability are readable by ID.
- Unknown/unapproved IDs return `404` or equivalent non-public behavior.
- Availability is sourced from MongoDB and labeled as sample when applicable.
- No official-availability claim appears in responses.

**Tasks**
- T-05-02-1 Implement detail/fare/availability services.
- T-05-02-2 Enforce approved-only visibility.
- T-05-02-3 Attach sample-label metadata.
- T-05-02-4 Add detail tests.

### US-05-03 — Search/query performance baseline
**Acceptance criteria**
- Search uses indexed fields for origin/destination/date.
- Performance is measured against the agreed NFR target once defined.
- Slow-query behavior is logged without exposing sensitive data.

**Tasks**
- T-05-03-1 Define indexes/query plan.
- T-05-03-2 Add measurement hooks.
- T-05-03-3 Validate against NFR target (decision-gated Q-07).

### US-05-04 — Search error and labeling consistency
**Acceptance criteria**
- Validation, not-found, and empty responses use the standard envelope.
- Sample-label semantics are consistent across catalog/search/detail endpoints.
- Guest browsing never exposes booking-only data.

**Tasks**
- T-05-04-1 Centralize sample-label response mapping.
- T-05-04-2 Add response-contract tests.
- T-05-04-3 Verify Guest read-only behavior.

## Risks
- Sample-data coverage is unresolved `[OPEN Q-01]`.
- No numeric performance target exists `[OPEN Q-07]`.
- Search must never expose unapproved or stale records.
