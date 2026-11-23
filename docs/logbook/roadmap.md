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

## [RM-008] Show the signed-in account
- **Goal:** anyone holding the phone can tell which account (and workshop) is signed in.
- **Scope:** visible on the home screen near the sign-out button; no profile or settings screen.
- **Done when:** home shows the signed-in email and its workshop name.
- **Date:** 2026-11-22 · **Status:** Open

## [RM-006] Production deploy for the workshop
- **Goal:** the workshop uses the app for real, apart from the dev data.
- **Scope:** second Supabase project for prod with every migration applied and public sign-ups off, deploy on Vercel (Hobby), the workshop's user accounts. Requires RM-005.
- **Done when:** the workshop logs in from their phone on the production URL and sees no dev data.
- **Date:** 2026-11-15 · **Status:** Open
