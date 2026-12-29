# 01: App Foundation, Auth (Email OTP + Admin) & Database Baseline

**What to build:** A runnable Next.js App Router monolith on **Bun** styled with Tailwind CSS and **shadcn/ui** themed directly from `docs/DESIGN.md`, connected to Neon PostgreSQL via Drizzle ORM with seeded **Package** tiers (**Basic**, **Premium**, **Exclusive**), protected dashboard/admin route shells powered by Better Auth (`emailOTP` via Resend and `admin` plugin), Bulletproof React feature folders, and a working Vitest harness.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] Project runs and builds cleanly using Bun as runtime and package manager.
- [ ] Tailwind CSS and shadcn/ui CSS variables accurately map the colors, radii (`4px` buttons, `6–12px` cards), `shadow-none` hairline borders, and fonts (`Cormorant Garamond`, `Manrope`, `Source Code Pro`) from `docs/DESIGN.md`.
- [ ] Bulletproof React feature folder skeleton exists (`shared → features → app` direction).
- [ ] Drizzle schema baseline is migrated to Neon and seeds `packages` (`basic`, `premium`, `exclusive`) with exact entitlements, prices, and **Active Period** durations (6 / 12 / 12 months).
- [ ] A **Customer** can register/sign in with an email OTP delivered via Resend and access `/dashboard` while unauthenticated visitors are redirected.
- [ ] Admin routes enforce role checks via Better Auth's `admin` plugin.
- [ ] Vitest runs cleanly with at least one passing entitlement/config smoke test.
