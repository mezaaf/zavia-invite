# 13: Critical E2E Journey Verification (Playwright)

**What to build:** End-to-end Playwright test suite covering the core **Zavia Invite** journeys against a test database and mocked Midtrans/Resend/R2 boundaries so regressions are caught before release.

**Blocked by:** 06: Public Invitation View, RSVP & Basic Watermark; 08: Premium Features — Digital Envelope, Love Story & Wishes Moderation; 09: Guest List & Personalized Link Tracking; 10: Exclusive Features — Live Streaming Embed & Bilingual Translation (ID ↔ EN); 11: Active Period Expiry Downgrade & 30-Day R2 Cleanup Job.

**Status:** ready-for-agent

- [ ] Covers full **Customer** flow: OTP sign-in → create **Draft** → edit core sections → mocked Midtrans checkout → **Published** URL live with locked `slug`.
- [ ] Covers **Guest** flow: **Personalized Link** greeting + `openedAt` tracking + **RSVP** and **Wishes** submission + **Digital Envelope** copy action.
- [ ] Covers **Expired** flow: simplified read-only public page (2-photo cap, disabled **Digital Envelope** / **Live Streaming** / new forms) and locked dashboard editing.
- [ ] Suite runs cleanly via Bun script in CI-compatible headless mode.
