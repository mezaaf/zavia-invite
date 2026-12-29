# 10: Exclusive Features — Live Streaming Embed & Bilingual Translation (ID ↔ EN)

**What to build:** Paid **Exclusive** features: **Live Streaming** embed player with automatic error fallback and an always-visible external link button underneath, plus **Bilingual Translation** (`ID ↔ EN`) behind a thin free-tier LLM adapter capped at 5 automatic generations per **Invitation** with unlimited manual editing and a public language toggle for **Guest**.

**Blocked by:** 06: Public Invitation View, RSVP & Basic Watermark; 07: Package Upgrade Flow.

**Status:** ready-for-agent

- [ ] **Live Streaming** section is gated to **Exclusive**; public view renders the embed player AND always displays the direct external link button below it (and replaces the embed area with a friendly fallback message if loading fails or URL is non-embeddable).
- [ ] **Bilingual Translation** toggle is enabled only after **Exclusive** payment is settled (never on **Draft** or lower tiers).
- [ ] Auto-translation converts structured text between `id` and `en` using a free-tier LLM adapter and enforces a hard server-side limit of 5 auto-generations per **Invitation**.
- [ ] **Customer** can freely edit generated translations manually without consuming generation quota.
- [ ] **Guest** sees an `ID / EN` switcher on public **Exclusive** invitations with translation enabled.
