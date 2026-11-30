# Database Interaction

## Source and status
MongoDB Atlas is confirmed. This document describes collections, relationships, and module read/write responsibilities for the blueprint in `BACKEND_ARCHITECTURE.md` and `BACKEND_WORKFLOWS.md`. Exact schema, ODM/driver, validation rules, indexes, and migration approach are undecided in `TECH_STACK.md`.

## Collection overview

| Collection | Core content | Used by | Notes |
|---|---|---|---|
| `users` | User identity, role, status, permitted profile fields. | Auth, Admin User Management, all ownership checks. | Password hash for email/password users; Google identity fields for Google users. Exposed profile fields `[OPEN Q-13]`. |
| `sessions` | Secure session records **if** server-side sessions are chosen. | Auth middleware. | Storage strategy undecided in `TECH_STACK.md`; secure sessions are confirmed. |
| `stations` | Station catalog records. | Catalog, Search. | Sample labeling `[OPEN Q-01]`. |
| `routes` | Ordered station references. | Catalog, Search. | Relates to `stations`. |
| `trains` | Train records with operator/route references. | Catalog, Operator Submissions. | Public visibility depends on approval. |
| `coaches` | Coach records linked to train, class, and layout. | Catalog, Operator Submissions, Reservations. | Coach-specific layout confirmed `[OPEN Q-11]`. |
| `seatClasses` | Seat class definitions. | Catalog, Submissions, Fares. | Approval required before public use. |
| `seatLayouts` | Coach-specific seat layout representation. | Catalog, Operator Submissions, Reservations. | Representation undecided `[OPEN Q-11]`. |
| `seats` | Seat identifiers within coaches/classes. | Catalog, Reservations, Availability. | Seat identifier/validation undecided `[OPEN Q-11]`. |
| `schedules` | Scheduled train services with route/time data. | Catalog, Search, Reservations, Bookings. | Only Approved schedules are public/bookable. |
| `fares` | Fare proposals and approved fares. | Catalog, Search, Reservations, Payments. | Only Approved fares are bookable. |
| `availability` | Seat availability state by schedule/coach/class/fare. | Catalog, Search, Reservations, Operator Operations. | Exact per-seat representation undecided `[OPEN Q-11]`. |
| `submissions` | Draft payload, `resourceType`, owner, status, reviewer metadata. | Operator Submissions, Admin Approval. | Statuses: Draft, Pending Approval, Approved, Rejected; edge rules `[OPEN Q-09]`. |
| `reservations` | Held seats, owner, schedule/fare refs, `expiresAt`, state. | Reservations, Payments. | Exact 10-minute hold; state labels in `BACKEND_WORKFLOWS.md`. |
| `bookings` | Unique `bookingId`, passenger owner, schedule/fare/seats, passenger details, status. | Bookings, Payments, Tickets, Cancellations, Admin/Operator. | Unique Booking ID on confirmed payment; generation mechanism undecided. Passenger detail fields `[OPEN Q-13]`. |
| `payments` | Payment record, provider refs, amount, status, mode. | Payments, Admin Operations, Cancellations. | Sandbox first; Live later `[OPEN Q-02]`. Provider payload `[OPEN Q-02]`. |
| `tickets` | Ticket record linked to booking, QR data, issue metadata. | Tickets, Operator verification. | QR payload/signing undecided `[OPEN Q-10]`. |
| `cancellations` | Booking cancellation request, policy decision, status. | Bookings, Admin Operations. | Policy values `[OPEN Q-06]`. |
| `refunds` | Refund attempt/result linked to cancellation and payment. | Cancellations, Payments, Admin Operations. | Provider support/status mapping `[OPEN Q-12]`. |
| `policies` | Admin-configured cancellation/refund rules. | Admin Policies, Cancellations. | Window/percentage values must not be hardcoded `[OPEN Q-06]`. |
| `settings` | System configuration key/value records. | Admin Settings, modules as needed. | Exact keys and environment boundaries `[OPEN Q-04, Q-13]`. |
| `counters` | Optional unique-ID allocator, e.g. Booking ID. | Bookings. | Mechanism undecided; may be replaced by another uniqueness strategy. |

## Key relationships

| Relationship | Cardinality | Enforced by |
|---|---|---|
| `routes.stationIds` → `stations._id` | many station refs per route | Catalog service validation |
| `trains.routeId` → `routes._id`; `trains.operatorId` → `users._id` | one route and owner per train | Submission ownership check `[OPEN Q-05]` |
| `coaches.trainId` → `trains._id`; `coaches.seatClassId` → `seatClasses._id`; `coaches.seatLayoutId` → `seatLayouts._id` | coach composition | Catalog/Submission service `[OPEN Q-11]` |
| `seats.coachId` → `coaches._id` | seats belong to coach | Reservation validation |
| `schedules.trainId` → `trains._id`; `schedules.routeId` → `routes._id` | schedule links train/route | Approval gate |
| `fares.scheduleId` → `schedules._id`; `fares.seatClassId` → `seatClasses._id` | fare applies to schedule/class | Approval gate |
| `availability.scheduleId`, `coachId`, `fareId` | inventory context | Atomic reservation update |
| `reservations.userId` → `users._id`; `reservations.seatIds` → seats | held inventory owner | Ownership check + expiry |
| `bookings.reservationId` → `reservations._id`; `bookings.passengerId` → `users._id` | confirmed booking lineage | Payment verification step |
| `payments.bookingId` → `bookings._id` | payment belongs to booking | Server-side verification |
| `tickets.bookingId` → `bookings._id` | ticket derived from booking | Ticket service |
| `cancellations.bookingId` → `bookings._id`; `cancellations.policyId` → `policies._id` | cancellation decision | Policy service |
| `refunds.cancellationId` and `refunds.paymentId` | refund lineage | Refund/Provider adapter `[OPEN Q-12]` |

## Module read/write matrix

| Module | Reads | Writes | Notes |
|---|---|---|---|
| Auth & Users | `users`, `sessions` if used | `users`, `sessions` if used | Password hashing and Google identity linking in service layer. |
| Admin User Management | `users` | `users` | Allowed operations `[OPEN Q-13]`. |
| Catalog | catalog collections, `availability` | none in public routes | Public reads filtered to Approved. |
| Operator Submissions | `submissions`, own catalog drafts | `submissions`; canonical collections on approval | Ownership `[OPEN Q-05]`. |
| Admin Approval | `submissions` | `submissions`; publishes to canonical catalog | Status edge rules `[OPEN Q-09]`. |
| Search | `schedules`, `routes`, `fares`, `availability` | none | Approved-only filter; sample label `[OPEN Q-01]`. |
| Reservations | `schedules`, `fares`, `availability`, `seats` | `reservations`, `availability` | Atomic check; exact 10-minute expiry. |
| Payments | `reservations`, `bookings` | `payments`, `bookings`, `reservations` release state | Server-side SSLCommerz verification only. |
| Bookings | `bookings`, `payments`, `reservations` | `bookings` on confirmation; cancellation link | Unique `bookingId`. |
| Tickets | `bookings` | `tickets` | QR/PDF details `[OPEN Q-10]`. |
| Cancellations & Refunds | `bookings`, `policies`, `payments` | `cancellations`, `refunds`, `bookings` status | No hardcoded policy values. |
| Operator Operations | `availability`, `bookings`, `users`, `tickets` | `availability` | Relevant passenger fields `[OPEN Q-13]`. |
| Admin Operations / Dashboards | cross-module reads | `settings`, `policies`; conditional `bookings`/`payments` patches | Boundaries `[OPEN Q-13]`. |

## Consistency rules

- Public catalog/search reads must only expose Approved schedules, fares, and related resources.
- Hold creation and release must be atomic to prevent double booking; mechanism undecided `[OPEN Q-07, Q-11]`.
- A booking is `CONFIRMED` only after server-side payment verification.
- `bookingId` must be unique; generation mechanism undecided.
- Callback, verification, cancellation, and refund writes should be idempotent; mechanism undecided.
- No collection or adapter for Stripe, email, SMS, in-app notifications, or email verification exists.

## Undecided database decisions

- ODM/driver, schema definition, validation library, migrations, indexing strategy, and transaction mechanism (`TECH_STACK.md`).
- Exact sample dataset content and labeling `[OPEN Q-01]`.
- Submission draft schemas and approval edge persistence `[OPEN Q-09]`.
- Seat layout/availability representation `[OPEN Q-11]`.
- QR payload and ticket fields `[OPEN Q-10]`.
- Refund status/value mapping `[OPEN Q-12]`.
- Admin user operations and passenger-detail field set `[OPEN Q-13]`.
