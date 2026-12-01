# Design Prompt Playbook — Railway Express

Step-by-step prompts for designing the application with an AI design tool (Figma AI, v0, Claude, etc.).

## Status & sources

- Planning aid only. No UI code or business logic is defined here.
- Sources of truth: `docs/01`–`07`, `docs/TECH_STACK.md`, `docs/backend/`, `docs/design/USER_FLOWS.md`, `docs/epics/EPIC_INDEX.md`.
- Do not invent business rules or values. Unresolved items stay marked `[OPEN Q-nn]` (`docs/06-risks-and-open-questions.md`).
- Confirmed visual stack: Next.js, TypeScript, Tailwind CSS, shadcn/ui. English only. Responsive web.

## How to use

1. Start a fresh design session and paste the **Master context** first.
2. Run steps **1 → 13** in order; one step per prompt.
3. Keep each output (tokens, components, screens, states) for the next step.
4. At every step, reject outputs that add excluded features, unapproved data, or invented policy values.
5. Record assumptions/open questions in the output instead of resolving them silently.

## Master context (paste first)

```text
You are a senior product designer for "Railway Express", a portfolio-grade Railway Ticket Booking & Management System.

Product: Guests search trains and view schedules. Passengers register/login, select approved seats, hold them for exactly 10 minutes, pay via SSLCommerz Sandbox, receive a confirmed booking and a PDF ticket with a secure QR, then manage history, cancellation requests, and refund status. Operators submit catalog resources and manage availability/bookings. Admins approve submissions and manage users, bookings, payments, settings, and cancellation/refund policies.

Confirmed stack and UI: Next.js + TypeScript + Tailwind CSS + shadcn/ui. English only. Responsive web.

Roles: Guest (read-only), Passenger, Operator, Admin. RBAC and ownership apply; deny by default.

Confirmed rules to reflect in every design:
- Only Approved schedules/fares are public and bookable.
- Sample data must be visibly labeled as sample, never as live official availability.
- Seat holds last exactly 10 minutes, auto-release on expiry, and double booking is prevented.
- Payment uses SSLCommerz Sandbox; verification is server-side; frontend success is never proof.
- A confirmed booking gets a unique Booking ID and a downloadable PDF ticket with a secure QR.
- Cancellation windows and refund percentages are Admin-configured; never display invented values.
- Strict exclusions: no Stripe, no email service or email verification, no booking emails, no SMS, no in-app notifications, no notification center.

Unresolved items must be marked [OPEN Q-nn] with neutral placeholders. Never invent rules, fields, limits, or values. Relevant registry: docs/06-risks-and-open-questions.md.

For every step deliver: screen layouts (desktop + mobile), component choices, all states (default, loading, empty, error, disabled), UI copy, accessibility notes, assumptions, and open questions. Do not write backend code or business logic.
```

---

## Step 1 — Visual direction & design tokens

```text
Using the Master context, define the visual direction for Railway Express.

Goals: calm, trustworthy, efficient; suitable for public transport booking and back-office work. Avoid clichés, decorative trains, and stock-photo-heavy layouts.

Deliver:
1. Brand personality in 3 adjectives with rationale.
2. Color system as semantic tokens mapped to shadcn/ui CSS variables: background, foreground, card, popover, primary, secondary, muted, accent, destructive, border, input, ring, plus success/warning/info for statuses. Include light theme; mark dark mode as optional and unconfirmed.
3. Contrast check: body text and status text meet WCAG AA (state that the standard is provisional [OPEN Q-08]).
4. Typography scale (display, h1–h3, body, small, caption, numeric/tabular for times, fares, booking IDs).
5. Spacing, radius, shadow, border, and icon conventions (lucide icons via shadcn/ui).
6. Data display rules for times, dates, fares, seat counts, and long Booking IDs.
7. Logo/wordmark placeholder guidance (text-based is acceptable).

Do not choose final brand colors from memory; propose a palette and explain usage. Flag any assumption.
```

## Step 2 — Component inventory

```text
Using the Master context and Step 1 tokens, define the reusable component inventory before any screen design.

Cover at minimum, mapped to shadcn/ui where possible:
- Actions: Button (variants/sizes/loading), IconButton, Link.
- Forms: Input, Textarea, Select, Combobox, DatePicker, Checkbox, RadioGroup, Switch, Field/Label/Help/Error.
- Display: Card, Badge, Alert, Table/DataTable, Tabs, Accordion, Tooltip, Skeleton.
- Overlays: Dialog, Sheet, DropdownMenu, Popover.
- Navigation: Header, Sidebar, Breadcrumbs, Pagination, Stepper, MobileNav.
- Domain: SeatCell (available/selected/held/booked/unavailable), SeatLegend, HoldTimer, FareRow, StatusBadge, BookingSummary, QRPanel, FileDownloadCard, EmptyState, SampleDataBadge, PolicyNotice.

For each: purpose, variants, sizes, states, accessibility notes, and which roles use it.

Define status semantics once, with text + icon + color (never color alone), for:
- Submission: Draft, Pending Approval, Approved, Rejected.
- Booking/payment: Pending, Verifying, Confirmed, Failed, Expired, Cancelled, Refund Pending, Refunded, Refund Unavailable.
Mark any status not confirmed by the blueprint as [OPEN].

Deliver a component sheet, not screens.
```

## Step 3 — App shell, navigation & route map

```text
Using the Master context, design the application shell and navigation.

Deliver:
1. Sitemap grouped by role:
   - Public: home, search results, schedule detail, login, register.
   - Passenger: dashboard, bookings list/detail, ticket, cancellation, refund status, profile.
   - Operator: dashboard, submissions, availability, bookings, passenger details, QR verify.
   - Admin: dashboard, approvals, users, bookings, payments, cancellations/refunds, settings, policies.
2. Header: public vs authenticated variants; role indicator; account menu; logout; no notification bell or inbox (excluded).
3. Operator/Admin sidebar with grouped sections, active states, collapsed/mobile behavior.
4. Breadcrumbs and page header patterns.
5. Route-level guards: unauthenticated → login with return path; wrong role → 403; missing record → 404.
6. Session-expiry and unauthorized states.

Include desktop and mobile layouts. Do not add routes outside approved Epics.
```

## Step 4 — Guest discovery: home, search, schedule

```text
Using the Master context, design the Guest (and shared public) discovery screens.

Screens:
1. Home: concise value proposition, train search form (origin, destination, date), how booking works in 3 steps, sample-data notice, login/register entry. No fabricated statistics, testimonials, or "live" claims.
2. Search results: search summary with edit action, result cards/rows (train, route, departure/arrival, duration, available classes/fares), sample badge, sorting/filtering limited to confirmed fields, loading skeleton, empty state, validation error.
3. Schedule detail: route/timeline, times, fares by approved class, availability summary, sample-data label, "Book" CTA. Guests clicking Book are sent to login with return path.

For each screen show desktop + mobile, all states, and exact copy for the sample-data notice. Flag ambiguous availability fields [OPEN Q-01, Q-11].
```

## Step 5 — Authentication

```text
Using the Master context, design authentication.

Screens/states:
1. Login: email/password, Google Login button, inline validation, invalid-credentials error (no account enumeration), loading, disabled submit.
2. Register: email/password (+ confirm if used), Google option, validation, duplicate-email error. Registration creates Passengers only; no role selector.
3. OAuth failure/cancel state with retry.
4. Session-expired dialog that preserves the intended destination.
5. Logged-out confirmation state.

Rules:
- No email-verification screens, no "check your inbox" flows, no password-reset email flow (email services are excluded; flag reset as undecided if raised).
- No notification preferences.
- Guest remains read-only; after auth, return to the pending booking step.

Deliver layouts, error copy, focus order, and accessibility notes.
```

## Step 6 — Seat selection & 10-minute hold

```text
Using the Master context, design the seat selection and hold experience.

Screen contents:
1. Journey summary and coach/class selector for approved data only.
2. Seat map per coach layout with legend: available, selected, held, booked, unavailable. Provide an accessible non-visual alternative (seat list with checkboxes and labels), since the layout format is undecided [OPEN Q-11].
3. Fare summary per selected seat/class.
4. Primary action "Hold seats" with loading and conflict handling.
5. Active-hold state: exact countdown from 10:00, expiry timestamp, "Proceed to payment" and "Release seats".
6. Expiry dialog: seats released, return to selection. Seat-taken conflict (409): identify affected seats and offer reselection.
7. Hold ownership error for another user's hold.

Do not invent per-booking seat limits or pricing rules; mark as [OPEN Q-07, Q-11]. Show desktop + mobile and all states.
```

## Step 7 — Checkout & payment handoff

```text
Using the Master context, design checkout and the SSLCommerz Sandbox handoff.

Screens/states:
1. Passenger details form before payment. Fields are not confirmed [OPEN Q-13]: use labeled placeholders and list them as assumptions, not final fields.
2. Order review: journey, seats, class, fare breakdown, hold countdown, policy notice placeholder.
3. "Pay with SSLCommerz" action → redirect/handoff state. No card fields in our UI; payment is hosted by SSLCommerz Sandbox.
4. Return states: verifying payment, confirmed-pending-server, failed, cancelled by user, hold expired, provider unavailable (502/504), retry guidance.
5. Copy must state that confirmation happens only after server-side verification; never show "Payment successful" from client return data.
6. Idempotent retry safety: returning or refreshing must not imply a new booking.

Deliver desktop + mobile, exact status copy, and a state transition strip. Flag provider details [OPEN Q-02].
```

## Step 8 — Booking confirmation & ticket

```text
Using the Master context, design confirmation and the ticket artifact.

Screens:
1. Confirmation: success only after server-verified payment; show unique Booking ID, journey summary, seats, fare paid, travel date/time, and actions "Download PDF ticket" and "Go to My Bookings".
2. Pending/unconfirmed state: do not claim success; explain verification is in progress with refresh guidance.
3. Booking detail: status, payment summary, ticket panel, cancellation entry.
4. PDF ticket layout (portrait, print-safe): project name, Booking ID, passenger/journey/seat/class/fare fields permitted by [OPEN Q-13], QR placement, issue note, sample/demo labeling if applicable. No official railway logos or claims.
5. QR panel: display, download, and a short validity note; verification result UI is covered in the Operator step.

All ticket/QR specifics are provisional [OPEN Q-10]. Deliver both screen and print layouts.
```

## Step 9 — Passenger dashboard & self-service

```text
Using the Master context, design the Passenger area.

Screens/states:
1. Dashboard: next journey, recent bookings, quick search, refund/cancellation status summaries. No notification feed.
2. Bookings list: status filters, empty state, pagination, row actions (view, ticket, cancel).
3. Booking detail: journey, seats, payment, ticket, cancellation/refund status timeline.
4. Cancellation request: eligibility from server-configured policy; show policy summary as returned; if policy is missing, show an explicit "policy unavailable" state. Never hardcode windows or percentages [OPEN Q-06].
5. Refund status: pending, processing, refunded, unavailable — mapped to provider capability [OPEN Q-12].
6. Destructive confirmation dialog with clear consequences.
7. Profile/account: only fields permitted by [OPEN Q-13].

Deliver desktop + mobile, empty/error/forbidden states, and copy that avoids promising refund amounts.
```

## Step 10 — Operator portal

```text
Using the Master context, design the Operator area.

Screens:
1. Dashboard: submission status counts, pending/rejected items, availability alerts, authorized bookings summary. No cross-operator data.
2. Submissions list: filters by status/resource type; Draft, Pending Approval, Approved, Rejected badges.
3. Submission editor wizard for trains, coaches, seat layouts, seat classes, schedules, and fares:
   - step navigation, validation summary, save draft, submit for approval, read-only view when Pending/Approved.
   - precise seat-layout editor is undecided [OPEN Q-11]: propose a table/grid abstraction and label it provisional.
4. Rejected state: rejection reason area (note requirement [OPEN Q-09]) and edit/resubmit.
5. Availability management: schedule/coach selection, editable availability with validation and confirmation.
6. Authorized bookings: list/detail, read-only by default; passenger details limited to relevant fields [OPEN Q-13].
7. QR verification: scan/manual code entry, verifying state, valid result (booking/journey summary), invalid/tampered/not-found/unauthorized results. Online-only unless [OPEN Q-10] resolves otherwise.

Enforce own-resource scope and show 403 states. Deliver desktop-first with mobile-safe tables.
```

## Step 11 — Admin portal

```text
Using the Master context, design the Admin area.

Screens:
1. Dashboard: pending approvals, bookings/payments oversight, cancellations/refunds needing attention. Use only data confirmed by the blueprint.
2. Approval queue: filters, submission summary, detail view, approve/reject actions with confirmation. Rejection note requirement is provisional [OPEN Q-09].
3. Users: list/detail with role/status; create/update/delete boundaries are undecided [OPEN Q-13]. Show read-only patterns by default and mark mutations as conditional.
4. Bookings: list/detail; state-changing actions only where [OPEN Q-13] allows.
5. Payments: list/detail with verification status; redact provider secrets; corrections are conditional [OPEN Q-12, Q-13].
6. Cancellations/refunds: list/detail, policy evaluation summary, refund initiation only when policy and provider allow, explicit unsupported state.
7. Settings: grouped, validated form; exact keys undecided [OPEN Q-04, Q-13].
8. Cancellation/refund policy builder: create/edit windows and percentages with no defaults, clear unset state, validation, and a warning that values apply to future cancellations. Deletion/lifecycle rules are undecided [OPEN Q-06].

Deliver desktop-first layouts, destructive confirmations, and audit-friendly detail views (no invented audit log).
```

## Step 12 — States, responsive behavior & accessibility

```text
Using the Master context, design the cross-cutting system behavior.

Deliver:
1. State matrix per major screen: loading, empty, validation error, 401, 403, 404, 409 conflict, 422 policy/business rejection, 500, 502/504 provider failure, offline/retry, session expiry.
2. Global patterns: sample-data badge, hold countdown, payment-verifying banner, policy-unavailable notice, redacted-data notice for Operators.
3. Responsive rules: mobile-first public/booking flows; desktop-first Operator/Admin tables with mobile alternatives (cards or horizontal scroll); sticky summary/timer on checkout.
4. Accessibility (provisional WCAG AA, final standard [OPEN Q-08]): focus order, visible focus, labels, error association, keyboard seat selection, screen-reader summaries, contrast, touch targets, reduced motion, no color-only status.
5. Copy deck rules: concise, plain English, no blame, no fake urgency, no notification promises.

Deliver annotated components/states, not new features.
```

## Step 13 — Design QA & handoff

```text
Using the Master context, audit the complete design set and prepare handoff.

Deliver:
1. Screen inventory: ID, name, roles, route, Epic reference, key states. Flag missing screens for EPIC-01–12.
2. Component coverage: every component used, variants, and gaps.
3. Token export mapped to Tailwind/shadcn CSS variables, plus typography/spacing tables.
4. Redlines/annotations for spacing, responsive breakpoints, and interaction behavior.
5. Traceability table: FR-1–FR-8 and NFR-1–NFR-13 → screens/components. Mark unmapped items.
6. Constraint audit checklist. Fail the design if it contains: Stripe, email/verification/booking email UI, SMS, notifications, unapproved data in public views, missing sample-data labels, fixed refund values/windows, client-trusted payment success, or role/ownership violations.
7. Open-questions list with the affected screens ([OPEN Q-01…Q-14]).
8. Handoff summary for engineering: what is final, provisional, and blocked.

Do not add scope during QA; report gaps instead.
```

---

## Screen inventory (target)

| ID | Screen | Roles | Epic | Critical states |
|---|---|---|---|---|
| S-01 | Home | Guest, all | 05 | sample notice, search validation |
| S-02 | Search results | Guest, all | 05 | loading, empty, error |
| S-03 | Schedule detail | Guest, all | 05 | unavailable, sample |
| S-04 | Login / Register | Guest | 02 | invalid, OAuth failure, expired session |
| S-05 | Seat selection | Passenger | 06 | taken, invalid layout, timer |
| S-06 | Checkout | Passenger | 06, 07 | hold expired, validation |
| S-07 | Payment return | Passenger | 07 | verifying, failed, cancelled, 502/504 |
| S-08 | Confirmation | Passenger | 07 | pending, confirmed |
| S-09 | Passenger dashboard | Passenger | 10 | empty, error |
| S-10 | Booking detail / ticket | Passenger | 08, 10 | unconfirmed, 403/404 |
| S-11 | Cancellation / refund | Passenger | 10 | policy missing, denied, unavailable |
| S-12 | Operator dashboard | Operator | 11 | empty, 403 |
| S-13 | Submission editor | Operator | 04 | draft, pending, rejected |
| S-14 | Availability | Operator | 11 | conflict, 403 |
| S-15 | Operator bookings / PII | Operator | 11 | redacted, 403 |
| S-16 | QR verify | Operator | 08 | valid, invalid, unauthorized |
| S-17 | Admin dashboard | Admin | 09 | empty |
| S-18 | Approval queue / review | Admin | 04 | pending, conflict |
| S-19 | Users | Admin | 09 | conditional actions |
| S-20 | Admin bookings / payments | Admin | 09 | oversight, redaction |
| S-21 | Cancellations / refunds | Admin | 09, 10 | policy/provider unavailable |
| S-22 | Settings / policies | Admin | 09 | invalid, unset, saved |

## Traceability

| Requirement | Screens |
|---|---|
| FR-1 public catalog & search | S-01, S-02, S-03 |
| FR-2 identity & access | S-04, route guards |
| FR-3 submissions & approval | S-13, S-18 |
| FR-4 booking, hold, payment | S-05–S-08 |
| FR-5 ticketing & QR | S-10, S-16 |
| FR-6 passenger self-service | S-09, S-11 |
| FR-7 admin management | S-17–S-22 |
| FR-8 operator operations | S-12, S-14–S-16 |
| NFR-1/8 security & privacy | All; S-15, S-20 redaction |
| NFR-2 integrity | S-05, S-06 |
| NFR-9 accessibility | All |
| NFR-11 provenance | S-01–S-03, S-10 |
| NFR-13 ticket integrity | S-10, S-16 |

## Guardrails

- Only Approved data appears publicly or in booking.
- Sample data is always labeled; never claim live official availability.
- Hold is exactly 10 minutes with visible expiry; no double booking.
- Never show payment success before server verification.
- No invented refund windows/percentages; show configured or "policy unavailable".
- No Stripe, email, email verification, booking emails, SMS, or notifications.
- Mark unresolved fields/rules `[OPEN Q-nn]`; do not fill gaps with assumptions.
