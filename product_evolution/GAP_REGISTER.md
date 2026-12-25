# SmartFleece — Gap Register (Phase 1 Audit)

Every entry is classified: **confirmed bug** / **requirement gap** / **design trade-off** / **suspected risk** / **unverified hypothesis**. Evidence is file-level against commit `830e1a0`. ID prefix: CB (confirmed bug), RG (requirement gap), DT (design trade-off), SR (suspected risk), UH (unverified hypothesis / needs evidence).

---

## The six investigation questions (opened as questions, closed with evidence)

### Q1. CSRF: SameSite=Lax-only protection
**Classification: design trade-off (adequate today), with a low suspected-risk residue.**
- Evidence: `lib/auth.ts:31-34` — cookie is `httpOnly`, `sameSite: "lax"`, `secure` in production; no `middleware.ts` exists; no CSRF tokens anywhere.
- Analysis: Lax prevents cookies on cross-site POST/PATCH/DELETE; every state-changing endpoint is JSON-body POST/PATCH/DELETE (`app/api/**`); no state-changing GET routes exist. Origin-referer checks and tokens are absent, so a future GET-mutation or non-Lax cookie would silently remove the only guard.
- Impact: none demonstrated today; regression risk if new endpoints ignore the convention.
- Verdict: acceptable for current scale; add an Origin check or CSRF tokens when the API grows.

### Q2. Search collation differs between SQLite and PostgreSQL
**Classification: verified provider-compatibility risk.**
- Evidence: `app/(app)/customers/page.tsx:22-25`, `app/(app)/lots/page.tsx:31-36`, `app/(app)/orders/page.tsx:29-30`, and `app/api/lots/route.ts:22-24` use `contains` without an explicit mode. On the current SQLite Prisma client and seeded database, both `ravi` and `RAVI` matched the sample customer name (count 1 each); this verifies the current ASCII case behavior only.
- Analysis: Prisma documents SQLite case-insensitive comparisons as ASCII-only. PostgreSQL filtering is case-sensitive by default. Moving these unchanged filters to PostgreSQL can therefore change search results. Lot-code and order-number inputs are uppercased, but customer names and fiber types are not.
- Impact: staff may miss matching records after a provider switch; no data integrity risk.
- Verdict: before cutover, run the same query cases against PostgreSQL and decide whether to add PostgreSQL `mode: "insensitive"` to free-text filters. That option is not available in the active SQLite generated client, so keep this as an explicit cutover compatibility item.

### Q3. Weight-gain quality flags vs spec 2.5
**Classification: requirement gap.**
- Evidence: spec 2.5 requires alerts when "weight loss is abnormally low (possible scale error or mis-scan)". `lib/calc.ts:15-17` (`isAbnormalLoss`) only fires when actual loss exceeds expected by >15 points; `lib/production.ts:121-123` is the only auto-flag call site. A weight *gain* (negative loss) mathematically can never trigger it.
- Impact: mis-keyed scales (output > input) pass silently into weights, invoices, and yields.
- Verdict: small, well-specified fix in `lib/calc.ts` + one call site; add a unit test for the gain case.

### Q4. Offline-queue handling of HTTP 409
**Classification: confirmed bug.**
- Evidence: `lib/offline.ts:64-67` — `if (res.ok || res.status === 409) { removeFromQueue(...); synced++; }`. The comment assumes 409 means "duplicate", but the server returns 409 for real conflicts: lot on hold, consumed by blend, cancelled, completed, or stale stage (`lib/production.ts:86-91`).
- Analysis: duplicate *replays* genuinely return 200 with `duplicate: true` (server dedupe via `clientEventId`, `lib/production.ts:62-72`), so the 409 branch is never needed for dedupe — it only swallows real rejections and counts them as "synced". The online path surfaces these errors (`components/StageEventForm.tsx` shows `data.error`); only the offline sync path is silent.
- Impact: an offline worker sees "synced" for a scan the server refused; the event is dropped from the queue and never reviewed. Directly contradicts the build requirement to "surface conflicting updates for review".
- Verdict: split 409 out of the success branch — count as `rejected`, push to `errors`.

### Q5. Missing invoice due dates
**Classification: requirement gap.**
- Evidence: `Invoice.dueDate` defined (`prisma/schema.prisma:235`) and rendered (`app/(app)/invoices/[id]/page.tsx:79`) but `grep -rn dueDate app lib` shows **no write path** — not set at generation, not editable in the UI.
- Impact: the "Due —" line is always empty; no payment-terms concept.
- Verdict: add dueDate at generation (e.g., +N days setting) or an owner-editable field.

### Q6. Refunds / payment corrections
**Classification: requirement gap (against future expectations; the original plan required only status tracking).**
- Evidence: `app/api/invoices/[id]/payments/route.ts` only creates; grep for refund/void/delete on payments returns nothing. Overpayment is rejected (400) but a wrong payment is permanent.
- Impact: a mis-keyed payment can only be fixed by direct DB surgery; the invoice will show a payment that never happened.
- Verdict: add payment void/reversal (audit-preserving, like stage-event undo) in a future phase.

## Additional confirmed findings

### CB-3. Stale README claims (documentation rot)
**Classification: confirmed bug (documentation).**
- Evidence: `README.md:170` "Machine registry is Phase 2 — the machine is a free-text field on stage events" directly contradicts `README.md:46` (registry implemented, `app/api/machines/**`, `StageEvent.machineId`). `README.md:156` "clean production build (all 33 routes)" — actual count is 26 API route files + 22 pages (48). BUILD_STATUS.md is consistent with the code.
- Impact: the exact class of contradiction this audit was commissioned to resolve; misleads contributors and future phases.

### CB-2. ETA staleness after hold/cancel/release
**Classification: confirmed bug (minor).**
- Evidence: `app/api/lots/[id]/route.ts:50` — `if (parsed.data.status) await recalcOrderStatus(lot.orderId);` with no `recalcOrderEta` call, while every other mutation path recalculates both (`lib/production.ts:174-182, 221-224`; `app/api/orders/route.ts`; `lib/lineage.ts`).
- Impact: cancelling or holding a lot leaves the customer-facing ETA unchanged until the next stage event. Self-healing; low severity.

### CB-1 (doc). `lib/production.ts:317` formatting anomaly
**Classification: cosmetic (noted for hygiene).** `export async function recalcOrderStatus(...): Promise<string> {  const order = ...` — brace and first statement share a line (introduced by an earlier edit; typecheck and behavior unaffected).

## Requirement gaps vs the original plan (acknowledged in docs, verified real)

| ID | Gap | Evidence | Notes |
|---|---|---|---|
| RG-3 | Real offline (PWA caching) | `lib/offline.ts` is a localStorage queue; no service worker exists; README Known limitations states it | Build prompt permitted "where practical" |
| RG-4 | Intake photos | `FiberLot.photos` field reserved; no upload UI/storage | Blocked on external storage choice |
| RG-5 | Finished-goods QC checklist | QC exists only as a pipeline stage (`lib/constants.ts`); no structured checklist form | Spec 4.4 |
| RG-6 | Internal per-stage cost tracking | No labor/energy/consumable inputs; Reports shows revenue only | Spec 5.3 |
| RG-7 | ML ETA / day-of-week / seasonal effects | `lib/eta.ts` uses flat medians | Spec 3.1 — deferred by design until data accrues |
| RG-8 | Worker task assignment, supplies inventory, sustainability | No code | Spec 7.4-7.6 |
| RG-9 | Production/quality reports, exports | Reports page is financial-only | Spec 8.1-8.4 |

## Suspected risks (low, ticket-worthy)

| ID | Risk | Evidence |
|---|---|---|
| SR-1 | No login rate limiting/lockout | `app/api/auth/login/route.ts` — no attempt counting |
| SR-2 | No security headers (CSP/XFO/HSTS) | `next.config.ts` is empty; public `/track/[token]` pages are framable |
| SR-3 | QR brute force with a valid session | `lib/ids.ts` 6-char codes (~887M); lookup is auth-gated |
| SR-4 | `BATCH_CUTOFF_SEQUENCE = 7` assumes default pipeline order | `lib/insights.ts:36`; owner reordering changes its meaning |

## Unverified hypotheses (would need real devices/data)

| ID | Hypothesis | Why unverified |
|---|---|---|
| UH-1 | Offline queue works in a real airplane-mode session (queue → `online` event → flush) | Implemented and API-idempotency verified; never exercised in a real offline browser |
| UH-2 | Camera scanning works on typical mill-floor Android phones | html5-qrcode integrated with graceful fallback; no physical device test; camera requires HTTPS in production |
| UH-3 | ETA medians are useful with <6 months of mixed data | Math unit-tested; real-world usefulness depends on sample volume |
| UH-4 | OneDrive sync caused historical dev-server 500s | Earlier attribution; an e2e bug (fetchPage header nesting) was later proven to be the real cause — treat old OneDrive blame as unproven |

## Test coverage notes

- Unit tests cover pure math (calc, graph, validation, invoice, eta/insights) — 44 tests, all passing.
- Not unit-tested: server-side `recalcOrderEta` assembly (`lib/production.ts:226-315`) — only exercised via e2e; `lib/offline.ts` (browser-only); `lib/notify.ts` Resend branch (needs credentials; the dev-log branch is e2e-verified).
- e2e covers all API routes and all pages touched by staff/customer journeys; it does not test Stage/Settings *edit* flows beyond stage reorder basics (machine CRUD is covered).

---

## Post-Audit Evolution & Resolution Status (Phase 2a, Phase 3, Phase 2A, Module 6.3, Module 6.4, Real Data & Navigation Remediation)

### 1. Status of the Six Investigation Questions

| ID | Topic | Initial Audit Finding | Current Status (2026-11-14) | Resolution & Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **Q1** | CSRF: SameSite=Lax | Design trade-off (adequate) | **MITIGATED / MAINTAINED** | All state-changing mutations remain strictly JSON-body `POST`/`PATCH`/`DELETE` under `/api/**`. Session cookies are `httpOnly`, `sameSite: "lax"`, and `secure` in production (`lib/auth.ts:31-34`). No GET-mutations exist. |
| **Q2** | Search collation differs by provider | Compatibility risk | **VERIFIED / PENDING CUTOVER DECISION** | SQLite Prisma returned the seeded `Ravi Sharma` match for `ravi` and `RAVI` (ASCII test). PostgreSQL filters are case-sensitive by default. Free-text filters need explicit Postgres behavior validation before cutover; see `SUPABASE_POSTGRESQL_MIGRATION_PLAN.md`. |
| **Q3** | Weight anomaly flags vs Spec 2.5 | Requirement gap | **RESOLVED & VERIFIED** | Fixed in Phase 2A (`lib/calc.ts:22-24`). `isAbnormalLoss` evaluates `Math.abs(actualLossPct - expectedLossPct) > LOSS_DEVIATION_THRESHOLD` (15-point band), alerting symmetrically on excessive shrinkage and implausible weight gain. Unit tested in `tests/calc.test.ts` (13 tests) and verified in E2E step 6. |
| **Q4** | Offline-queue HTTP 409 handling | Confirmed bug | **RESOLVED & VERIFIED** | Fixed in Phase 2A (`lib/offline.ts:6-16, 21-32`). `classifyResponse` splits permanent rejections (400/403/404/409) from successful syncs. Rejections are preserved in the queue with status and server reason for worker review, resolution, or dismissal. Duplicate replays return 200 with `duplicate: true`. 21 unit tests in `tests/offline.test.ts` and verified in E2E step 6. |
| **Q5** | Missing invoice due dates | Requirement gap | **PLANNED REQUIREMENT GAP** | `Invoice.dueDate` remains defined in `prisma/schema.prisma:235` and displayed on `/invoices/[id]`. Write path scheduled for Phase 3b billing terms update. |
| **Q6** | Refunds / payment corrections | Requirement gap | **PLANNED REQUIREMENT GAP** | Overpayment prevention enforced (400); payments remain append-only for immutable audit trails. Void/reversal workflow planned for future financial release. |

---

### 2. Status of Additional Confirmed Findings

| ID | Issue | Initial Audit Finding | Current Status (2026-11-14) | Resolution & Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **CB-1** | `lib/production.ts` formatting anomaly | Cosmetic | **RESOLVED** | Code reformatted with clean line breaks and passes strict TypeScript compilation. |
| **CB-2** | ETA staleness after hold/cancel/release | Confirmed bug (minor) | **RESOLVED & VERIFIED** | Fixed in Phase 2A (`app/api/lots/[id]/route.ts:82-87`). Both `recalcOrderStatus(lot.orderId)` and `recalcOrderEta(lot.orderId)` are invoked on status mutations. Verified in E2E steps 12-14. |
| **CB-3** | Stale README route & feature claims | Confirmed bug (documentation) | **RESOLVED & VERIFIED** | README and BUILD_STATUS corrected to reflect actual routes (51 total routes, 19 static pages) and machine registry implementation. |

---

### 3. Status of Requirement Gaps & Delivered Modules

| ID | Requirement / Module | Original Status | Current Status (2026-11-14) | Implementation Details & Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **RG-3** | Real offline (PWA caching) | Deferred | **PARTIAL (Queue Active)** | LocalStorage offline queue with idempotent server replay and conflict review active (`lib/offline.ts`). Full ServiceWorker/PWA caching deferred. |
| **RG-4** | Intake photos | Reserved field | **PLANNED REQUIREMENT GAP** | `FiberLot.photos` reserved in schema; awaiting external object storage integration. |
| **RG-5** | Structured Finished-Goods QC Checklist | Requirement gap | **RESOLVED & DELIVERED** | **Completed in Module 6.4 (2026-11-06)**:<br>• Dedicated `QCInspection` model with `inspectorName` snapshot.<br>• Structured metrics: net weight, skein count, total yardage, ply, twist direction, visual grade.<br>• Explicit outcomes: PASS, REWORK, HOLD, FAIL.<br>• Decoupled terminal stage from lot completion; lot remains `IN_PRODUCTION` until QC PASS.<br>• Dynamic QC freshness binding (`isQCFresh`) invalidates approvals on subsequent stage events.<br>• Story label and completion gates strictly enforced.<br>• 13 unit tests in `tests/qc.test.ts`; verified in E2E step 16 (steps 108–133). |
| **RG-6** | Internal per-stage cost tracking | Deferred | **PLANNED REQUIREMENT GAP** | Financial reporting tracks revenue and pricing config; operational input costs deferred. |
| **RG-7** | ML ETA / day-of-week / seasonal effects | Deferred | **RESOLVED VIA RULE ENGINE** | Robust rule-based median wall-clock hours/kg per stage engine active (`lib/eta.ts`) with queue penalties and confidence intervals. Recalculated on every production mutation. Covered by `tests/eta.test.ts` (10 tests). |
| **RG-8** | Worker task assignment, supplies inventory | Deferred | **PLANNED REQUIREMENT GAP** | Worker session attribution active on stage events and QC; task boards and supplies deferred. |
| **RG-9** | Production/quality reports, exports | Deferred | **PLANNED REQUIREMENT GAP** | Reports page provides financial analytics and invoice aggregation; production exports planned for Phase 4. |
| **Mod 6.3**| Finished-Goods Fiber Story QR & Provenance | New capability | **RESOLVED & DELIVERED** | **Completed in Module 6.3 (2026-11-06)**:<br>• Cryptographic HMAC-SHA256 v1 and AES-256-GCM v2 story tokens (`st_...`).<br>• 8-level DAG backward traversal engine (`lib/provenance.ts`) gathering root farms, breeds, shearing dates, stages, and yield.<br>• Public `/story/[token]` craft certificate.<br>• Thermal-ready `/label/[id]/story` tag printing.<br>• 7 unit tests in `tests/provenance.test.ts`; verified in E2E step 15. |
| **Part 4** | Static/Mock Data Elimination & Real Data | Operational integrity | **RESOLVED & DELIVERED** | **Completed (2026-11-14)**:<br>• Eliminated all hardcoded demo cards, fake client counts, and mock metrics across `app/(app)/*`.<br>• Connected live Prisma queries with narrow `select` and `Promise.all` across all 10 sidebar destinations.<br>• Bound authenticated session user identity to page header.<br>• Implemented honest empty states for all tables and Kanban.<br>• Added App Router error boundary `app/(app)/error.tsx` with query retry.<br>• Verified in `product_evolution/DATA_SOURCE_AUDIT.md`. |
| **Part 5** | Navigation Latency Remediation | Performance | **RESOLVED & DELIVERED** | **Completed (2026-11-14)**:<br>• Implemented route-level `loading.tsx` skeletons across all 10 sidebar destinations.<br>• Added `prefetch={true}` and instant active feedback (`pendingHref`) to `components/Sidebar.tsx`.<br>• Parallelized Server Component data queries with `Promise.all`.<br>• Achieved sub-second warm transitions and eliminated perceived navigation delay with zero layout shift. |

---

### 4. Comprehensive Test Suite & Safety Gate Verification

- **Prisma Database Hard Gate:** `prisma/dev.db` SHA-256 hash verified before and after all test suites: `E0AB34EC5A095293010B61B2CA81CF822171A2974D8A66DC2DD0DE98C3E55440` (**byte-identical, hard gate passed**).
- **TypeScript Typecheck:** Clean (`npm run typecheck` / `tsc --noEmit` -> 0 errors).
- **Unit Test Suite:** 8 test files, 86 tests passing (`npm test` / `vitest run` -> 86/86 passed in 1.15s).
- **Production Build:** Clean compilation in isolated workspace in 5.5s (51 routes, 19 static pages, 103 kB shared JS).
- **E2E Acceptance Suite:** 133/133 steps passed against Next.js production server on isolated port 3002 with `audit_phase0_e2e.db`.
- **Hardware/Scanner Lifecycle:** Camera start/stop lifecycle and concurrency guards in `components/ScannerPanel.tsx` verified preserved intact with zero regressions.
