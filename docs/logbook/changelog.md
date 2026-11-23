# Changelog

Permanent record of all finished work. Indexed by task code
(`TD-`, `RM-`, `WL-`). Reverse order: newest on top.

**Entry format:**

```
## [CODE] Title (YYYY-MM-DD HH:MM)
Summary in ≤2 lines of what was done.
```

---

## [RM-008] Show the signed-in account (2026-11-22 21:10)
Home shows the signed-in email and its workshop under the header, or "Sin taller" for an account not assigned yet.

## [WL-006] Multi-workshop accounts (2026-11-22 21:06)
Vehicles belong to a workshop; RLS limits cars, readings, maintenance and intervals to the account's workshop, with plates unique per workshop.
Existing accounts and cars move to a "Pruebas" workshop; workshops and members are managed by SQL (README, "Accounts").

## [RM-007] Launch polish (2026-11-22 18:01)
Amber identity with installable app icons, 44 px controls, save toasts, Spanish error pages, and a home list with status and current km.
The vehicle detail now leads with its due services and "Nuevo mantenimiento", with call and WhatsApp buttons for the owner.

## [TD-002] Default 404 page in English (2026-11-22 17:45)
Spanish `not-found.tsx` and `error.tsx` with a way back to the vehicle list (part of RM-007).

## [RM-005] Due-service alerts (2026-11-18 11:32)
Default km/month intervals per service type with per-vehicle overrides on `/autos/[id]/intervalos`; the `vehicle_service_due` view computes when each service is due.
Home lists overdue and upcoming services (1,000 km or 30 days ahead) for types the vehicle already had.

## [RM-004] Maintenance history (2026-11-18 09:50)
`service_types` (fixed seeded list) and `maintenance_records`, listed on the vehicle detail with create, edit and confirmed delete; km is required and prefilled.
The current km and the km rule now read readings and maintenance together through the `vehicle_odometer` view.

## [RM-003] Mileage readings (2026-11-18 08:54)
`mileage_readings` table (no edit), current km plus history with add and confirmed delete on the vehicle detail; readings must fit between earlier and later ones, never in the future.
Creating a vehicle takes an optional current km as its first reading.

## [RM-002] Vehicles (2026-11-15)
`vehicles` table with RLS (no delete, unique normalized plate), list with plate search on `/`, create, detail and edit pages.
Tested end to end against the dev database.

## [RM-001] Base and login (2026-11-15)
Next.js 16 app in `apps/web` with shadcn/ui, Spanish mobile-first layout, manifest and a dev container in `apps/docker`.
Email and password login with Supabase Auth; the proxy sends anyone without a session to `/login`.
