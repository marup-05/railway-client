# EPIC-03 — Catalog Domain & Sample Data

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | EPIC-01, EPIC-02 |
| Primary refs | FR-1.3, FR-3.2, NFR-11; `backend/DATABASE_INTERACTION.md` |
| Open decisions | Q-01, Q-11; ODM/schema approach in `TECH_STACK.md` |

## Goal
Define and persist the railway catalog domain and provide clearly labeled sample data for public and booking flows.

## Business value
Creates the authoritative data foundation for search, approval, inventory, and booking without implying an official live railway feed.

## Scope
- Collections: stations, routes, trains, coaches, seat classes, seat layouts, seats, schedules, fares, availability.
- Ownership and approval-status fields required by later Epics.
- Labeled synthetic sample dataset.
- Basic public catalog reads for approved data.

## Out of scope
- Operator submission UI/workflow (EPIC-04).
- Search ranking and date filtering (EPIC-05).
- Seat hold/concurrency (EPIC-06).
- External railway API integration.

## User Stories

### US-03-01 — Catalog collection model
**Acceptance criteria**
- All required catalog entities have a documented MongoDB collection/model.
- Relationships match `DATABASE_INTERACTION.md`.
- Records can carry approval ownership/status metadata.
- Seats/layouts support coach-specific representation without assuming an unresolved format.

**Tasks**
- T-03-01-1 Finalize model fields and references (decision-gated Q-11).
- T-03-01-2 Implement schemas/repositories using the chosen data layer.
- T-03-01-3 Add seed-independent relationship checks.

### US-03-02 — Labeled sample dataset
**Acceptance criteria**
- Seed data covers stations, routes, trains, coaches, classes, layouts, seats, schedules, fares, availability.
- Every sample record is identifiable as sample in API responses.
- Documentation never describes sample data as live official availability.
- No official railway API is called.

**Tasks**
- T-03-02-1 Prepare sample dataset (decision-gated Q-01).
- T-03-02-2 Implement idempotent seeding.
- T-03-02-3 Expose sample-label metadata.

### US-03-03 — Public catalog reads
**Acceptance criteria**
- Station, route, train, coach, seat-class, layout, schedule, fare, and availability reads work.
- Only Approved records are returned publicly.
- Unknown IDs return `404`; invalid query input returns `400`.
- Responses identify sample data where applicable.

**Tasks**
- T-03-03-1 Implement catalog read services/repositories.
- T-03-03-2 Implement approved-only filtering.
- T-03-03-3 Add pagination/error handling.
- T-03-03-4 Add endpoint tests.

### US-03-04 — Data integrity baseline
**Acceptance criteria**
- Referential links are validated before persistence.
- Unique identifiers/indexes are defined for catalog keys.
- Invalid references do not create orphaned public records.

**Tasks**
- T-03-04-1 Define required uniqueness/validation rules.
- T-03-04-2 Add repository validation and indexes.
- T-03-04-3 Add integrity tests.

## Risks
- Seat layout/seat validation is unresolved `[OPEN Q-11]`.
- Sample coverage/ownership is unresolved `[OPEN Q-01]`.
- Schema rigidity may cause rework if approval fields change `[OPEN Q-09]`.
- ODM/migration approach is undecided.
