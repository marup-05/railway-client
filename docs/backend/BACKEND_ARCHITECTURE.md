# Backend Architecture

## Source and status
This blueprint follows `docs/01`–`07`, `docs/TECH_STACK.md`, and `docs/design/USER_FLOWS.md`. It documents structure only; no implementation was started.

**Confirmed backend baseline:** Node.js, Express.js, JavaScript, MongoDB Atlas, SSLCommerz Sandbox, Google OAuth plus email/password, RBAC, secure sessions, English-only responses.

**Deployment note:** `TECH_STACK.md` confirms Vercel but leaves the Express hosting scope undecided. Earlier docs mention Render; treat that as pending reconciliation, not a confirmed backend target. See [Undecided inputs](#undecided-inputs).

## Layered structure

```mermaid
flowchart TD
    C[Next.js client] --> API[Express API - /api/v1]
    API --> MW[Middleware chain]
    MW --> CTRL[Controllers]
    CTRL --> SVC[Services]
    SVC --> REPO[Data repositories]
    REPO --> DB[(MongoDB Atlas)]
    SVC --> ADAPTERS[Integration adapters]
    ADAPTERS --> GOOGLE[Google OAuth]
    ADAPTERS --> SSL[SSLCommerz Sandbox]
    SVC --> TICKET[Ticket and QR component]
```

- **Routes** map HTTP method/path to a controller.
- **Controllers** translate HTTP input/output; they do not own business rules.
- **Services** enforce business rules, orchestrate modules, and call providers.
- **Repositories** encapsulate MongoDB access; the ODM/driver approach is undecided.
- **Adapters** isolate Google, SSLCommerz, and PDF/QR components so services stay testable.

## Request-to-response lifecycle

1. Client sends request to `/api/v1/...` or `/health`.
2. Express parses the request and attaches request context. Request IDs and log format are undecided.
3. **Auth middleware** resolves the secure session and role; public routes skip this.
4. **RBAC/ownership middleware** checks the minimum role and record ownership. Operator "authorized" exceptions are unresolved `[OPEN Q-05]`.
5. **Validation middleware** validates params, query, and body server-side. Validation library is undecided.
6. **Controller** calls the appropriate service with validated input and identity context.
7. **Service** applies rules, coordinates other services/adapters, and calls repositories.
8. **Repository** reads/writes MongoDB Atlas.
9. Controller maps service output to the standard response envelope and status code.
10. **Error middleware** normalizes failures, logs the event, and returns the standard error shape. Logging/error tooling is undecided.

## Module responsibilities

| Module | Controller responsibility | Service responsibility | Data responsibility | Main collaborators |
|---|---|---|---|---|
| System/Health | Expose liveness endpoint. | Report API status. | None required. | — |
| Auth & Users | Register, login, Google login, logout, current user. | Password hashing, Google account linking/creation, secure sessions, role claims. | `users`, session store if chosen. | All modules consume identity context. |
| Admin User Management | Admin user list/detail/create/update/delete endpoints. | Enforce Admin boundaries and status/role changes. Exact allowed operations undecided `[OPEN Q-13]`. | `users`. | Auth. |
| Catalog | Public stations, routes, trains, coaches, seat classes, layouts, schedules, fares, availability. | Expose only Approved data; attach sample-data labeling. | `stations`, `routes`, `trains`, `coaches`, `seatClasses`, `seatLayouts`, `seats`, `schedules`, `fares`, `availability`. | Submissions/Approval, Search. |
| Submissions & Approval | Operator create/edit/submit; Admin list/approve/reject. | Enforce ownership, submission states, approval gate, resubmission of Rejected items. Edge rules undecided `[OPEN Q-09]`. | `submissions`, canonical catalog collections. | Catalog, Auth. |
| Search | Public schedule search endpoint. | Filter to Approved schedules/fares and valid origin/destination/date. | Reads `schedules`, `routes`, `fares`, `availability`. | Catalog. |
| Reservations/Holds | Create/read/cancel hold. | Atomically prevent double booking; create exactly 10-minute hold and automatic release. | `reservations`, `availability`, `seats`. | Search/Catalog, Payments. |
| Bookings | Passenger history/detail; cancellation request and status endpoints. | Ownership checks; booking state transitions; unique Booking ID assignment on confirmed payment. | `bookings`, `reservations`. | Payments, Tickets, Cancellations. |
| Payments | Initiate, verify, callback, status endpoints. | Server-side SSLCommerz verification; idempotent confirmation; never trust frontend success. | `payments`, `bookings`, `reservations`. | Reservations, Bookings, SSLCommerz adapter. |
| Tickets & QR | Download PDF ticket; verify QR. | Generate ticket from confirmed booking; resolve QR server-side. QR/PDF details undecided `[OPEN Q-10]`. | `tickets`, `bookings`. | Bookings, Operator operations. |
| Cancellations & Refunds | Passenger cancel/status/refund-status; Admin cancellation/refund management. | Evaluate Admin-configured policy and provider capability; no hardcoded values. | `cancellations`, `refunds`, `policies`, `payments`, `bookings`. | Bookings, Payments, Admin settings. |
| Operator Operations | Availability, bookings, passenger details, QR verification endpoints. | Restrict to own resources unless authorized; expose only relevant passenger details. | `availability`, `bookings`, `users`, `tickets`. | Catalog, Bookings, Tickets. |
| Admin Management | Dashboards, settings, policies, bookings/payments/cancellations oversight. | Central administrative orchestration within defined boundaries. | `settings`, `policies`, plus cross-module reads. | All modules. |
| Dashboards | Role-specific summary endpoints. | Aggregate already-available data for each role. Exact widgets undecided. | Reads role-relevant collections. | All role modules. |

## Module interaction map

- **Auth → all modules:** supplies user ID, role, and ownership context for authorization.
- **Submissions → Approval → Catalog:** Operator drafts become public only after Admin approval; only Approved schedules/fares feed Search and Booking.
- **Search → Reservations:** selected approved schedule/fare/seat data seeds a hold.
- **Reservations → Payments → Bookings:** a verified payment converts a held selection into a confirmed booking with a unique Booking ID.
- **Bookings → Tickets:** confirmed booking generates downloadable PDF + QR.
- **Bookings → Cancellations → Refunds:** cancellation uses Admin-configured policy; refund status depends on SSLCommerz support.
- **Admin/Operator modules** orchestrate the above within role boundaries; deny by default.

## Cross-cutting concerns

| Concern | Backend treatment | Status |
|---|---|---|
| Authentication | Email/password + Google Login, password hashing, secure sessions. | Confirmed; library/token strategy undecided. |
| Authorization | RBAC plus ownership checks on every protected route. | Confirmed; Operator exception undecided `[OPEN Q-05]`. |
| Validation | Server-side validation for params, query, and body. | Confirmed; tooling undecided. |
| Error handling | Normalized error envelope and status codes defined in `API_DETAILS.md`. | Proposed convention. |
| Payment security | Server-side verification only; frontend success never trusted. | Confirmed. |
| Idempotency | Callback, confirmation, cancellation, and refund paths must be safe on retry. | Required by NFR-3; mechanism undecided. |
| Observability | Health endpoint and structured logs planned. | Required by NFR-6; tooling undecided. |
| Exclusions | No Stripe, email service, email verification, booking emails, SMS, in-app notifications. | Confirmed exclusion. |

## Undecided inputs

These do not change confirmed requirements but must be resolved before implementation:

- API hosting scope on Vercel vs. separate host; Express process model and long-running expiry job location.
- Backend TypeScript adoption; current confirmation is JavaScript.
- MongoDB driver/ODM, schema validation, migrations, and transaction mechanism.
- Auth library, session storage, cookie/token strategy, Google OAuth credentials/callbacks `[OPEN Q-03]`.
- SSLCommerz SDK/adapter details and Sandbox credentials `[OPEN Q-02]`.
- PDF/QR libraries, QR payload/signing, verification mode `[OPEN Q-10]`.
- Seat layout representation and hold concurrency mechanism `[OPEN Q-11, Q-07]`.
- Cancellation/refund policy values, setup, and provider refund mapping `[OPEN Q-06, Q-12]`.
- Admin user operations and relevant passenger-detail fields `[OPEN Q-13]`.
- Logging, monitoring, CI/CD, and environment management tooling from `TECH_STACK.md`.
