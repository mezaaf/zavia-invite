# Core tech stack and feature-based architecture

The application is built as a full-stack Next.js App Router (TypeScript) monolith running on **Bun** (runtime and package manager), styled with Tailwind CSS and **shadcn/ui** whose CSS theme tokens map directly to [DESIGN.md](../DESIGN.md) (Deep Botanical Maroon `#4F1122`, Warm Ivory `#FFF8F7`, Botanical Sage `#496457`, Champagne Bronze `#B8864D`, `Cormorant Garamond`, `Manrope`, `Source Code Pro`, hairline `1px` borders, `shadow-none`, `4px` button radius). Code is organized using Bulletproof React feature-based folders. Persistence uses Neon (serverless PostgreSQL) with Drizzle ORM, media assets (gallery photos and uploaded audio) are stored in Cloudflare R2, authentication uses Better Auth with the `admin` and `emailOTP` plugins, and payments go through Midtrans Snap behind a thin adapter.

## Consequences

- Cloudflare R2 avoids egress charges when high-volume **Guest** traffic loads gallery photos and background music.
- Better Auth `emailOTP` removes password-reset UX friction for one-time wedding **Customer** accounts while the `admin` plugin handles catalog/order administration cleanly.
- Midtrans Snap sits behind an internal adapter so another Indonesian payment gateway (e.g. Xendit or Tripay) can be swapped in without touching **Order** domain logic.
