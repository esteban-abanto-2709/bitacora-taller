# Technical Debt

Shortcuts, pending decisions and future risks in this project.
Code `TD-###` (never reused). Once resolved, the entry moves to the changelog
and is deleted from here.

**Entry format:**
- **Location:** affected `file:line`.
- **Risk:** 1 to 10 (1-3 cosmetic · 4-6 slows down/moderate · 7-9 latent bug or security · 10 critical).
- **Problem:** what's wrong, condensed.
- **Future impact:** what it can cause if left alone.
- **Suggestion:** (optional) how to fix it, in one line. A hint for whoever picks it up, not a spec.
- **Date** and **Status** (Open / In progress).

---

## [TD-001] Dev container doesn't pick up code changes on Windows
- **Location:** `apps/docker/compose.yaml`
- **Risk:** 3/10
- **Problem:** Turbopack doesn't receive file events through the Docker Desktop bind mount, so every change needs `docker compose restart web`. A restart is not always enough: Turbopack's cache in the `.next` volume kept serving the old `globals.css` until `.next/dev` and `.next/cache` were deleted.
- **Future impact:** slower feedback while developing; easy to test stale code by mistake.
- **Suggestion:** try Docker Desktop synchronized file shares; `watchOptions.pollIntervalMs` only as a last resort.
- **Date:** 2026-11-15 · **Status:** Open

## [TD-003] Home reads the whole odometer history
- **Location:** `apps/web/src/app/vehicle-list.tsx`
- **Risk:** 3/10
- **Problem:** to show each car's current km, the vehicle list fetches every row of `vehicle_odometer` and keeps the newest per vehicle in memory.
- **Future impact:** home gets slower as readings and maintenance pile up over the years; irrelevant for one workshop's fleet today.
- **Suggestion:** a `vehicle_current_km` view with `distinct on (vehicle_id)`, the same query `vehicle_service_due` already uses.
- **Date:** 2026-11-22 · **Status:** Open
