# 03 — User Roles

## Status
Candidate role model. The final set depends on `[OPEN Q-03]`; permissions below are proposals, not grants.

## Role definitions (candidate)

| Role | Purpose | Status |
|---|---|---|
| Guest | Unauthenticated browser; may browse, checkout only if approved. | Conditional `[OPEN Q-03]` |
| Passenger | Registered customer owning bookings. | Baseline |
| Admin | Manages catalog, inventory, rules and overall bookings. | Baseline |
| Staff | Assists customers at a counter or by phone. | Conditional `[OPEN Q-03]` |
| Auditor / Support | Read-only oversight of bookings and audit trail. | Conditional `[OPEN Q-03, Q-06]` |

## Permission matrix (proposed)

Legend: ✅ allowed · ❌ denied · ⚠️ conditional / needs decision · *own* = only own records.

| Permission | Guest | Passenger | Admin | Staff | Auditor |
|---|---|---|---|---|---|
| P1 Search / view catalog | ✅ | ✅ | ✅ | ✅ | ✅ |
| P2 Create booking | ⚠️ `[Q-03]` | ✅ | ✅ | ✅ | ❌ |
| P3 View own bookings / tickets | ⚠️ by reference `[Q-03]` | ✅ *own* | ✅ all | ⚠️ assigned | ❌ |
| P4 Cancel booking | ⚠️ `[Q-03]` | ✅ *own* | ✅ | ⚠️ assigned | ❌ |
| P5 Manage catalog / inventory | ❌ | ❌ | ✅ | ⚠️ read-only | ❌ |
| P6 Configure rules | ❌ | ❌ | ✅ | ❌ | ❌ |
| P7 View all bookings | ❌ | ❌ | ✅ | ⚠️ filtered | ✅ read-only |
| P8 Process refunds | ❌ | ❌ | ⚠️ dual control `[Q-06]` | ⚠️ if allowed `[Q-03]` | ❌ |
| P9 View audit log | ❌ | ❌ | ✅ | ❌ | ✅ |
| P10 Assist booking on behalf | ❌ | ❌ | ✅ | ✅ | ❌ |

## Governing rules (proposed)
- **Ownership**: Passenger scope is limited to own bookings; privileged access must be justified by role.
- **Least privilege**: deny by default; add permissions only when a confirmed role need exists `[OPEN Q-03]`.
- **Separation of duties**: refund initiation and approval should not be a single role if refunds exist `[OPEN Q-02, Q-06]`.
- If guest checkout is rejected, remove Guest P2/P4 and require authentication for J-1.

## Open decisions affecting this document
- Final role set and guest access `[OPEN Q-03]`.
- Whether refunds exist and who may approve them `[OPEN Q-02, Q-06]`.
- Audit requirements `[OPEN Q-06]`.
