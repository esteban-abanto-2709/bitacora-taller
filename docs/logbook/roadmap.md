# Roadmap

Committed work: what will be done. Code `RM-###` (never reused).
Ordered by priority, top first. When a task is finished it moves to the
changelog and is deleted from here.

**Entry format:**
- **Goal:** what we want to achieve.
- **Scope:** (optional) what's in and what's out.
- **Open questions:** (optional) what must be decided when starting.
- **Done when:** clear completion criterion.
- **Date** and **Status** (Open / In progress).

---

## [RM-007] Launch polish
- **Goal:** the app looks and feels like a finished product on the phone before the workshop starts using it.
- **Scope:** app icon and amber identity, larger touch targets, save/delete toasts, Spanish 404 and error pages, status on the home list, vehicle detail reorganized around due services with call and WhatsApp buttons. Absorbs WL-003 and closes TD-002. Dark mode, skeletons, live search and relative dates stay out until the workshop gives feedback.
- **Done when:** the app installs with its own icon and the four screens (login, home, vehicle detail, forms) pass an end-to-end check on a phone-sized screen.
- **Date:** 2026-11-22 · **Status:** In progress (2026-11-22)

## [RM-006] Production deploy for the workshop
- **Goal:** the workshop uses the app for real, apart from the dev data.
- **Scope:** second Supabase project for prod with every migration applied and public sign-ups off, deploy on Vercel (Hobby), the workshop's user accounts. Requires RM-005.
- **Done when:** the workshop logs in from their phone on the production URL and sees no dev data.
- **Date:** 2026-11-15 · **Status:** Open
