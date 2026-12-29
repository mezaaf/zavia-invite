# 03: Draft Invitation Editor & Live Preview (Basic Core)

**What to build:** A **Customer** can create a free **Draft** **Invitation**, pick an available **Template**, choose a unique URL `slug`, edit core wedding sections through a structured form editor alongside a live mobile preview, and switch **Template** within their allowed tier without losing entered content.

**Blocked by:** 01: App Foundation, Auth (Email OTP + Admin) & Database Baseline; 02: Template Catalog & Public Preview.

**Status:** ready-for-agent

- [ ] An authenticated **Customer** can create multiple **Draft** **Invitation** records under one account.
- [ ] `slug` uniqueness and format validation run server-side and are editable while status is **Draft**.
- [ ] Structured editor saves and live-previews opening quote/verse, couple/host profiles, special welcome note shown on open, built-in background music selection, and unlimited event schedule items (date, time, timezone WIB/WITA/WIT, venue, address, Google Maps link).
- [ ] Switching to another **Template** at the same or lower **Package** tier preserves all existing **Invitation** content and events.
