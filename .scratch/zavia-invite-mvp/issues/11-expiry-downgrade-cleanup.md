# 11: Active Period Expiry Downgrade & 30-Day R2 Cleanup Job

**What to build:** Graceful read-only downgrade the moment an **Invitation** passes `activeUntil` (even before cron runs), plus a protected daily maintenance job that transitions overdue invitations to **Expired**, sends a Resend warning email when gallery photos exceed 2, and permanently deletes R2 photos beyond index 2 after a 30-day grace period.

**Blocked by:** 04: Media Uploads via Cloudflare R2 (Photos & Custom Audio); 06: Public Invitation View, RSVP & Basic Watermark; 08: Premium Features — Digital Envelope, Love Story & Wishes Moderation.

**Status:** ready-for-agent

- [ ] When `now > activeUntil`, the public page renders in simplified read-only mode: hides **Digital Envelope** and **Live Streaming**, disables new **RSVP** and **Wishes** forms, keeps existing **Wishes** read-only, and displays at most the first 2 gallery photos.
- [ ] When `now > activeUntil`, dashboard editing and media uploads are rejected server-side while viewing/exporting past **RSVP** and **Wishes** stays allowed.
- [ ] Daily cron endpoint (protected by secret) marks overdue **Published** invitations as `expired`, sends one warning email via Resend for invitations with > 2 photos (`expiredNotifiedAt`), and deletes R2 objects at `sortOrder >= 2` once 30 days pass after notification (`mediaCleanedAt`).
- [ ] Automated tests with mocked clock + fake R2/Resend verify immediate downgrade, single warning email, and cleanup deleting only photos beyond index 2 after 30 days.
