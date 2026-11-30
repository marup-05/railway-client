# 07 — Development Roadmap

## Status & gates
Milestones below are **planning only** and are ordered for a solo developer. No development may begin until the sponsor gives explicit approval after reviewing these docs.

- **G0 — Authorization gate:** explicit approval to start implementation. This revision does not pass that gate.
- **G1 — Design-detail gate:** close design-critical items before the milestone that needs them (Q-03/Q-04 for M1; Q-01/Q-05/Q-09/Q-11 for M2–M3; Q-02 for M4; Q-06/Q-10/Q-12 for M5–M6).
- No dates are assigned until `[OPEN Q-14]` is answered.

## Milestones

| # | Milestone | Goal | Depends on | Deliverables | Exit gate |
|---|---|---|---|---|---|
| M0 | Blueprint sign-off | Review and approve these seven docs. | Sponsor review | Updated `01`–`07`, open-question registry. | Explicit approval to proceed; no code written yet. |
| M1 | Foundation & auth | Next.js/TypeScript/Tailwind, Express, MongoDB connection, auth, RBAC skeleton. | G0, Q-03, Q-04 | Email/password + Google Login, password hashing, secure sessions, protected APIs, server-side validation, role middleware, env config. | Both login methods work; roles enforced; email verification and messaging absent. |
| M2 | Data model & approval workflow | Persist the required MongoDB domain data and submission lifecycle. | M1, Q-01, Q-05, Q-09, Q-11 | Train/station/route/coach/seat/seat class/schedule/fare/availability schemas; Operator create/submit; Admin approve/reject; Draft/Pending/Approved/Rejected states; labeled sample data. | Only Approved items are public; Rejected resubmission works; ownership checks verified. |
| M3 | Search, seat selection & hold | Public browsing and 10-minute seat reservation. | M2, Q-07, Q-11 | Guest search/schedules; Passenger coach/seat selection; exactly 10-minute hold; auto-release; double-booking prevention. | Concurrency/expiry tests pass; no double booking. |
| M4 | Payment & booking confirmation | SSLCommerz Sandbox end-to-end. | M3, Q-02 | Sandbox session, server-side verification, unique Booking ID, failure paths. | Verified payment only confirms booking; frontend success alone cannot confirm. |
| M5 | Ticketing & passenger self-service | PDF/QR ticket and cancellation/refund status. | M4, Q-06, Q-10, Q-12 | Downloadable PDF with Booking ID + secure QR; booking history; cancellation request; refund status. | Ticket verified by Operator; policy-driven cancellation/refund confirmed. |
| M6 | Admin & Operator operations | Complete role-specific management. | M5, Q-05, Q-13 | Admin user/booking/payment/settings/policy management; Operator availability, authorized bookings, passenger detail view, QR verification. | Permission matrix in `03` verified end-to-end. |
| M7 | Hardening & deployment | Production-minded validation and deploy. | M6, Q-04, Q-07, Q-08 | Security review, tests, logs/health/metrics, accessibility baseline, Vercel/Render/Atlas deployment, Sandbox-only payment. | Agreed NFR/accessibility targets met or formally waived; deployed demo runs. |
| M8 | Future increments | Post-MVP improvements. | Q-02, Q-01, Q-14 | SSLCommerz Live enablement; expanded labeled sample data; QR/PDF hardening; backlog items from `05`. | Sponsor prioritization and approval. |

## Sequencing notes
- One milestone at a time; do not start M1 before G0.
- M4 depends on a working hold from M3; never confirm on unverified payment.
- Live SSLCommerz mode belongs only to M8.
- Stripe, email services, email verification/booking emails, SMS, in-app notifications and notification systems remain excluded at every milestone (`02-requirements.md` §Strict exclusions).
- Documentation is updated with each milestone; future decisions are recorded in the `06` decision log.
