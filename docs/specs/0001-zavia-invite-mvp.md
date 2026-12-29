# Spec: Zavia Invite MVP

**Status**: `ready-for-agent` (no external issue tracker configured; saved locally)
**Glossary**: [GLOSSARY.md](../../GLOSSARY.md)
**Design System**: [DESIGN.md](../DESIGN.md)
**ADRs**: [0001](../../docs/adr/0001-structured-section-editor.md), [0002](../../docs/adr/0002-internal-code-templates.md), [0003](../../docs/adr/0003-core-tech-stack.md), [0004](../../docs/adr/0004-graceful-expiry-downgrade.md)

---

## Problem Statement

Couples in Indonesia planning a wedding need a fast, mobile-friendly digital invitation that feels custom-designed without hiring a web developer or fighting complex drag-and-drop editors. Existing free tools lack localized wedding workflows (multiple event schedules, digital gift envelopes with copyable bank/physical addresses, WhatsApp-friendly personalized guest links, Indonesian/English bilingual support), while agency-built sites are expensive and slow to turn around.

## Solution

**Zavia Invite** is a wedding-focused SaaS platform where a **Customer** signs in via email OTP, picks an internal **Template**, builds a **Draft** **Invitation** for free using a structured section editor with live preview, and pays once via Midtrans Snap to publish it under a locked path-based URL (`/{slug}`). Three tiered **Package** options (**Basic**, **Premium**, **Exclusive**) control feature entitlements, **Template** access, gallery limits, **Personalized Link** quotas, and **Active Period**. After the **Active Period** ends, the URL remains viewable in a lightweight read-only mode so couples never lose a working memory link while storage stays bounded.

---

## User Stories

### Authentication & Account
1. As a **Customer**, I want to sign in or register using an email OTP code delivered by Resend, so that I do not have to remember a password.
2. As a **Customer**, I want to manage multiple **Invitation** records under one account, so that I can prepare separate events or help family members without creating extra accounts.
3. As an Admin, I want role-based access enforced via Better Auth's `admin` plugin, so that only authorized staff can manage the catalog, pricing, orders, and moderation.

### Template Catalog & Discovery
4. As a **Customer**, I want to browse active **Template** designs filtered by **Package** tier (Standar, Premium, Eksklusif) with live preview demos, so that I can choose a design before purchasing.
5. As an Admin, I want to create, update, enable/disable, and assign a **Package** tier to each **Template** entry in the catalog, so that I can launch or retire internal code-based templates without editing database rows manually.

### Draft Creation & Structured Editor
6. As a **Customer**, I want to create a **Draft** **Invitation** and pick an available **Template** for free before paying, so that I can verify how my real photos and text look.
7. As a **Customer**, I want to customize a unique URL `slug` while my **Invitation** is still in **Draft**, so that the link matches our couple name.
8. As a **Customer**, I want to edit opening quotes/verses, couple/host profiles, and a special welcome note shown when a **Guest** opens the **Invitation**, so that guests immediately receive the tone and context of our wedding.
9. As a **Customer**, I want to add an unlimited number of event schedule items (date, time, timezone WIB/WITA/WIT, venue address, Google Maps link), so that akad, resepsi, ngunduh mantu, or other sub-events all fit cleanly.
10. As a **Customer**, I want to see a live mobile-first preview beside the structured section editor, so that I know exactly how the **Invitation** will render on a **Guest**'s phone.
11. As a **Customer**, I want to choose background music from the built-in library (all packages) or upload my own MP3 file up to 5 MB (Premium/Exclusive), so that the invitation matches our atmosphere.
12. As a **Customer**, I want to upload gallery photos up to 2 MB each (JPG/PNG/WebP) directly to Cloudflare R2 via presigned URLs, capped at 2 (**Basic**), 10 (**Premium**), or 20 (**Exclusive**) photos.
13. As a **Customer** on **Premium** or **Exclusive**, I want to add *Love Story* timeline entries, so that guests can read our journey.
14. As a **Customer** on **Premium** or **Exclusive**, I want to configure a **Digital Envelope** with bank/e-wallet accounts and a physical gift shipping address that guests can copy with one tap.
15. As a **Customer** on **Exclusive**, I want to configure a **Live Streaming** embed URL that displays an embedded player and always shows a direct fallback button underneath it (even when the embed loads successfully), so that guests can still watch if embeds fail on mobile browsers.
16. As a **Customer**, I want to switch my **Invitation** to another **Template** within my current **Package** tier (or lower) without losing any entered content or uploaded media.

### Bilingual Translation (Exclusive)
17. As a **Customer** who has paid for **Exclusive**, I want to write my **Invitation** in one primary language (`ID` or `EN`) and trigger an auto-translate toggle to generate the other language (`EN` or `ID`), so that international guests can read our wedding details.
18. As a **Customer** on **Exclusive**, I want the auto-generated translation capped at 5 automatic generations per **Invitation** while keeping unlimited manual editing of the translated text, so that translation stays accurate without runaway API cost.
19. As a **Guest** viewing an **Exclusive** **Invitation** with translation enabled, I want to toggle between Bahasa Indonesia and English seamlessly.

### Checkout, Payment & Upgrades
20. As a **Customer**, I want to purchase a **Package** via Midtrans Snap (one-time payment) with a clearly itemized **Admin Fee** of Rp5.000 per **Order**, so that there are no surprise fees at checkout.
21. As a **Customer**, I want my **Invitation** status to transition from **Draft** to **Published** automatically upon verified Midtrans webhook settlement, with the URL `slug` locked from further customer edits.
22. As a **Customer**, I want to receive an email confirmation via Resend when my **Order** is paid, so that I have a payment receipt and direct link to manage my **Invitation**.
23. As a **Customer** who already paid for **Basic** or **Premium**, I want to upgrade to a higher **Package** by paying `(target_package_price - prior_package_price_paid) + Rp5.000 Admin Fee`, unlocking new features without losing existing data.
24. As an Admin, I want to configure **Package** prices and inspect **Order** records and webhook statuses, so that I can adjust pricing or resolve edge-case payment inquiries.
25. As an Admin, I want to override a locked `slug` when a **Customer** makes a legitimate typo request after publishing.

### Guest List & Personalized Links
26. As a **Customer** on **Basic**, I want to share a single generic **Invitation** URL (`/{slug}`) showing a generic greeting (*"Bapak/Ibu/Saudara/i"*), while still enforcing no arbitrary `?to=` query parameter overrides.
27. As a **Customer** on **Premium** (up to 100 entries) or **Exclusive** (unlimited), I want to manage a **Guest List** in the dashboard (manual add and CSV import) to generate a unique **Personalized Link** per **Guest** (`/{slug}?g={code}`).
28. As a **Customer** on **Premium** or **Exclusive**, I want a one-click WhatsApp share button with pre-filled invitation text for each **Guest List** entry, and status tracking showing whether each **Guest** has opened the link or submitted an **RSVP**.

### Public Invitation Experience (Guest)
29. As a **Guest**, I want to open an **Invitation** without logging in, see the cover (with my personal name when opening a **Personalized Link**, or a generic greeting otherwise), dismiss the special opening note, and explore the full wedding details smoothly on mobile.
30. As a **Guest**, I want to view a live countdown to the event, open Google Maps directions, and save any event schedule item to my phone calendar (*Add to Calendar* / `.ics`).
31. As a **Guest**, I want to see the Zavia Invite watermark on **Basic** invitations and no watermark on **Premium** and **Exclusive** invitations.
32. As a **Guest** (via either a **Personalized Link** or a generic link with manual name input), I want to submit an **RSVP** on any **Package** and submit **Wishes** on **Premium** or **Exclusive** invitations, protected by basic rate limiting.
33. As a **Customer**, I want to moderate (hide or delete) inappropriate **Wishes** and export **RSVP**/**Guest List** responses from my dashboard.

### Active Period & Expiry Downgrade
34. As a **Customer**, I want my **Active Period** to start from the **last event schedule date** (6 months for **Basic**, 12 months for **Premium** and **Exclusive**), so that buying early never wastes active time.
35. As a **Guest** opening an **Expired** **Invitation**, I want to see a clean simplified read-only page displaying couple info, event schedule, *Love Story*, existing **Wishes** (read-only), and at most 2 gallery photos — with **Digital Envelope**, **Live Streaming**, and new **RSVP**/**Wishes** forms disabled.
36. As a **Customer** with an **Expired** **Invitation**, I want dashboard editing and new media uploads locked, while still being able to view/export past **RSVP** and **Wishes** data.
37. As a **Customer** with an **Expired** **Invitation** containing more than 2 gallery photos, I want to receive a warning email via Resend before a 30-day grace period elapses, after which photos beyond the first 2 are permanently deleted from Cloudflare R2.

---

## Implementation Decisions

### Architecture & Module Boundaries (Bulletproof React)
Organize `src/` strictly by feature (`shared → features → app`, no cross-feature imports; compose at `app/` routes):
- `src/features/auth` — Better Auth client/server setup (`admin` + `emailOTP` plugins), OTP sign-in UI, session guards.
- `src/features/templates` — Internal code-based **Template** registry (mapping catalog `templateKey` → React component), catalog browsing, tier filtering, preview wrapper.
- `src/features/invitations` — Core **Invitation** CRUD, structured section editor, live preview, slug validation/locking, **Active Period** & **Expired** read-only enforcement, public renderer.
- `src/features/guests` — **Guest List** management (CRUD, CSV import), **Personalized Link** code generation & quota checks, WA share link formatter, **RSVP** and **Wishes** submission/moderation/export.
- `src/features/billing` — **Package** definitions/pricing lookup, **Order** creation, upgrade price calculation, Midtrans Snap adapter, webhook verification & idempotent settlement.
- `src/features/media` — Presigned upload URL generation for Cloudflare R2, MIME/size validation (2 MB image, 5 MB MP3), built-in audio track catalog, expiry cleanup job for photos beyond index 2.
- `src/features/translation` — **Exclusive**-only `ID ↔ EN` translation toggle, thin free-tier LLM adapter (e.g. Gemini API free tier), 5× generation quota enforcement, editable translated content overlay.
- `src/features/admin` — Admin dashboard for **Template** catalog metadata, **Package** pricing, **Order** audit, **Invitation** moderation, and post-publish slug override.

### Core Domain Rules & State Shapes
```ts
type PackageCode = "basic" | "premium" | "exclusive";
type InvitationStatus = "draft" | "published" | "expired";
type LanguageCode = "id" | "en";

// Effective upgrade calculation (per Order):
// - Initial purchase: package.priceIdr + ADMIN_FEE_IDR (5000)
// - Upgrade: Math.max(0, targetPackage.priceIdr - totalPackagePricePaidIdr) + ADMIN_FEE_IDR (5000)
// Note: Prior Admin Fee (Rp5.000) is NEVER credited toward Package price difference.
```

### Package Entitlement Matrix (Enforced Server-Side)
| Capability | `basic` | `premium` | `exclusive` |
|---|---|---|---|
| **Template** tiers allowed | `basic` | `basic`, `premium` | `basic`, `premium`, `exclusive` |
| **Active Period** after last event | 6 months | 12 months | 12 months |
| Gallery photos max | 2 | 10 | 20 |
| Built-in background music | Yes | Yes | Yes |
| Custom MP3 upload (≤ 5 MB) | No | Yes | Yes |
| Unlimited schedules, Maps, Calendar, Countdown | Yes | Yes | Yes |
| Opening quote, profiles, special welcome note | Yes | Yes | Yes |
| **RSVP** | Yes | Yes | Yes |
| **Wishes** (with moderation) | No | Yes | Yes |
| **Digital Envelope** (bank + physical address copy) | No | Yes | Yes |
| *Love Story* timeline | No | Yes | Yes |
| **Guest List** & **Personalized Link** quota | 0 (generic link only) | 100 | Unlimited |
| **Live Streaming** embed + always-visible link button | No | No | Yes |
| **Bilingual Translation** (`ID ↔ EN`, ≤ 5 auto-gen) | No | No | Yes |
| Priority CS badge/support channel | No | No | Yes |
| Zavia Invite footer watermark | Shown | Hidden | Hidden |

### Schema Overview (Neon PostgreSQL + Drizzle ORM)
- Auth tables managed by Better Auth (`user` with `role`, `session`, `account`, `verification`).
- `packages` — `id`, `code`, `name`, `priceIdr`, `activePeriodMonths`, `entitlements` (typed JSONB).
- `templates` — `id`, `key` (maps to internal component), `name`, `thumbnailUrl`, `tier` (`PackageCode`), `isActive`.
- `invitations` — `id`, `ownerId`, `packageId`, `templateId`, `slug` (unique), `status` (`draft` | `published` | `expired`), `primaryLanguage`, `content` (structured JSONB), `translatedContent` (nullable JSONB), `translationGenCount` (default 0), `activeUntil` (nullable timestamp derived from last event date), `expiredNotifiedAt`, `mediaCleanedAt`, `publishedAt`.
- `invitation_events` — `id`, `invitationId`, `title`, `startsAt`, `endsAt`, `timezone`, `venueName`, `address`, `mapsUrl`, `sortOrder` (supports unlimited schedule items & simple `activeUntil` calculation).
- `invitation_media` — `id`, `invitationId`, `kind` (`photo` | `audio`), `r2Key`, `mimeType`, `sizeBytes`, `sortOrder`, `deletedAt`.
- `guests` — `id`, `invitationId`, `code` (unique short token per invitation), `name`, `groupLabel`, `phone`, `openedAt`.
- `rsvps` — `id`, `invitationId`, `guestId` (nullable for generic link), `guestName`, `attendance` (`attending` | `declined` | `maybe`), `guestCount`, `createdAt`.
- `wishes` — `id`, `invitationId`, `guestId` (nullable), `authorName`, `message`, `isHidden`, `createdAt`.
- `orders` — `id`, `invitationId`, `customerId`, `kind` (`initial` | `upgrade`), `targetPackageId`, `packageAmountIdr`, `adminFeeIdr` (5000), `totalAmountIdr`, `midtransOrderId`, `snapToken`, `status` (`pending` | `paid` | `failed` | `expired`), `paidAt`.

### External Integrations (Behind Thin Adapters)
- **Midtrans Snap**: Creates transaction tokens; verifies webhook SHA-512 signature before idempotently flipping `orders.status` → `paid`, updating `invitations.packageId`/`status`/`activeUntil`, and sending receipt via Resend.
- **Cloudflare R2**: Presigned PUT URLs validated server-side for MIME, size (2 MB photo / 5 MB MP3), and remaining **Package** quota before signing.
- **Resend**: Transactional emails for Better Auth `emailOTP`, **Order** confirmation, and 30-day **Expired** media-deletion warning.
- **Translation Provider**: Thin server-side adapter using a free-tier LLM API (e.g. Gemini API free tier) converting structured invitation text between `id` and `en`. Strictly guarded: paid **Exclusive** only, `translationGenCount < 5`.

### Key Guards & Edge Cases
- **Slug Lock**: Server rejects `slug` mutations when `status !== "draft"` unless caller has Admin role.
- **No `?to=` Bypass**: Public renderer ignores any arbitrary `?to=` query param; personal greetings resolve strictly from `guests.code` matching the `invitationId`.
- **Expired Mode**: Both public page and dashboard mutations check derived/stored expiry (`now > activeUntil`). Even if a background cron has not yet flipped `status`, the effective read-only downgrade applies immediately when `now > activeUntil`.
- **Live Streaming Fallback**: Always render the direct external link button underneath the embed container, and swap the embed area for a friendly fallback notice if the iframe fails or URL is non-embeddable.
- **Scheduled Maintenance Job**: Daily cron (e.g. Vercel Cron / protected route) marks overdue **Published** invitations as `expired`, sends warning emails for > 2 photos, and deletes R2 objects beyond `sortOrder >= 2` once 30 days have passed after `expiredNotifiedAt`.
- **Rate Limiting**: Apply IP/invitation-scoped rate limiting on public **RSVP** and **Wishes** endpoints and OTP requests.

---

## Testing Decisions

Good tests verify **external behavior through high-level seams**, never internal React state or Drizzle query details.

### Proposed Primary Seams (please confirm)
1. **Billing & Entitlement Service Seam** (unit/integration tests):
   - Initial & upgrade **Order** calculation (`target - prior + 5000`, never crediting prior **Admin Fee**).
   - Midtrans webhook signature verification & idempotent settlement (duplicate webhook must not double-apply or fail).
   - Server-side **Package** entitlement enforcement (gallery cap, MP3 upload block, **Guest List** quota, **Bilingual Translation** gate & 5× cap, **Slug** lock after publish).
2. **Lifecycle & Expiry Seam** (integration tests with mocked clock + R2/Resend fakes):
   - `activeUntil` computation from the latest `invitation_events.startsAt` (+6 mo Basic, +12 mo Premium/Exclusive).
   - Immediate read-only downgrade when `now > activeUntil` (blocks edits/uploads/new RSVP/Wishes, hides **Digital Envelope** & **Live Streaming**, caps gallery to 2 photos).
   - 30-day grace-period cleanup job: sends warning once via Resend, deletes only photo index ≥ 2 from R2 after 30 days.
3. **Critical End-to-End Journeys** (Playwright):
   - OTP sign-in → create **Draft** → edit sections → pay (mocked Midtrans settlement) → **Published** URL live → **Personalized Link** greeting + **RSVP**/**Wishes** submission → **Guest** link tracking.

*(No prior test suite exists in this greenfield repo; Vitest + Playwright are recommended matching Bulletproof React conventions.)*

---

## Out of Scope

- Non-wedding invitation types (birthdays, circumcision, corporate events, etc.).
- Free-form Canva-style visual drag-and-drop builder.
- Third-party designer template marketplace or uploader.
- Reseller, agency, white-label, or multi-editor collaborator accounts.
- Custom domain mapping and subdomain routing (`{slug}.domain.com`).
- Automated WhatsApp blast/broadcast API (manual 1-click WA share link only).
- On-site QR Code check-in / digital guestbook scanner.
- Prorated upgrade or refund workflows.
- Simultaneous bilingual editing for **Basic** or **Premium**, or languages other than `id` and `en`.

---

## Further Notes

- Next recommended step once seams are confirmed: scaffold the Next.js App Router project with TypeScript, Tailwind CSS, shadcn/ui, Drizzle + Neon config, Better Auth setup, and Bulletproof React folder skeleton.
- To publish future specs directly to an issue tracker (GitHub Issues / Linear), run `/setup-matt-pocock-skills` first.
