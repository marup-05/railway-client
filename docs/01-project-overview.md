# 01 — Project Overview

## Status & reading guide
Draft v0.2 — sponsor decisions applied. This revision updates only the seven existing files in `docs/`. No application code, package files, project initialization, or Git changes were made. Genuinely unresolved items live only in `06-risks-and-open-questions.md` and are referenced as `[OPEN Q-nn]`.

## Vision (from the project brief)
A **production-minded, portfolio-grade Railway Express Ticket Booking & Management System**. Scope covers public schedule browsing, authenticated booking and payment, Operator submissions, and Admin approval/management. "Production-minded" means correctness, security, operability and testability are first-class even in a portfolio demo.

## Confirmed technical baseline

| Layer | Decision |
|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB; MongoDB Atlas for deployment |
| Authentication | Email/password + Google Login; password hashing; RBAC; secure sessions |
| Payment | SSLCommerz, Sandbox first, Live later; server-side verification required |
| Deployment | Vercel (frontend), Render (API), MongoDB Atlas (data) |
| Language | English only |
| Exclusions | Stripe, email services, email verification, booking emails, SMS, in-app notifications — detailed once in `02-requirements.md` §Strict exclusions and applied everywhere |

## Objectives

**Stated by sponsor**
- End-to-end booking plus management experience suitable for a portfolio.
- Three roles — Admin, Operator, Passenger — with read-only Guest browsing.
- Sandbox-first payment flow that never trusts a frontend success response.
- Approval-controlled catalog data: only Admin-approved schedules/fares are bookable.

**Architectural objectives (retained from earlier blueprint)**
- Separation of client, API, domain and persistence concerns.
- Transactionally safe seat allocation with a fixed 10-minute hold.
- Repeatable local setup, automated tests, basic operability (health, logs).
- Decisions captured in documentation rather than left implicit in code.

## Scope boundaries

| Area | Confirmed position | Open detail |
|---|---|---|
| Public browsing | Guests may search trains and view schedules. | Sample data coverage `[OPEN Q-01]` |
| Booking | Login required; select coach/seat; 10-minute hold; prevent double booking. | Seat/layout rules `[OPEN Q-11]` |
| Payment | SSLCommerz Sandbox; server-side verification; Live later. | Credentials/Live switch `[OPEN Q-02]` |
| Ticketing | Downloadable PDF with unique Booking ID and secure QR. | QR/PDF details `[OPEN Q-10]` |
| Catalog management | Operator submits; Admin approves/rejects; only Approved is public/bookable. | Approval edge cases `[OPEN Q-09]` |
| Roles | Admin, Operator, Passenger; Guest read-only. | Ownership exception/user boundaries `[OPEN Q-05, Q-13]` |
| Cancellation/refund | Admin-configured windows/percentages; provider support applies. | Initial policy config `[OPEN Q-06, Q-12]` |
| Notifications | Explicitly excluded. | None |
| Deployment | Vercel, Render, MongoDB Atlas. | Provisioning/env ownership `[OPEN Q-04]` |
| NFR targets | Not numerically defined. | `[OPEN Q-07, Q-08]` |

## Logical architecture (technology-specific)

```text
Browser (Next.js / TypeScript / Tailwind CSS)
  → Express API (Node.js)
      • auth/RBAC, ownership checks, server-side validation
      • catalog + approval workflow, booking/hold, payment verification
      • ticketing/PDF+QR, admin and operator operations
  → MongoDB / Atlas
      • train, station, route, coach, seat, seat class, schedule, fare, availability
      • submissions, bookings, payments, policies/settings
  → SSLCommerz (Sandbox now; Live later)
  → Google OAuth (login provider)
```
No email, SMS, in-app notification, or Stripe adapter exists.

## Document map
- `02-requirements.md` — confirmed FR/NFR set, strict exclusions, traceability.
- `03-user-roles.md` — roles and permission matrix.
- `04-user-workflows.md` — journeys, workflows, state models.
- `05-mvp-scope.md` — MVP inclusions, deferrals, exit criteria.
- `06-risks-and-open-questions.md` — decision registry, risks, constraints.
- `07-development-roadmap.md` — solo-developer milestones and gates.

## Working glossary
- **Submission**: Operator-created train, coach, seat layout, seat class, schedule or fare proposal; must be Admin-approved before public use.
- **Approved schedule/fare**: the only state eligible for public display and booking.
- **Hold**: exactly 10 minutes of seat reservation during pending payment.
- **Booking ID**: unique identifier assigned on confirmed booking.
- **Ticket**: downloadable PDF carrying the Booking ID and a secure QR for verification.
- **Refund policy**: Admin-configured window and percentage; no fixed values are assumed in these docs.
