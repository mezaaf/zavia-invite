# 09: Guest List & Personalized Link Tracking

**What to build:** Dashboard **Guest List** management (manual add, edit, delete, CSV import) enforcing **Package** quotas (**Basic**: 0, **Premium**: 100, **Exclusive**: unlimited), generating unique **Personalized Link** tokens (`/{slug}?g={code}`), 1-click WhatsApp share links with pre-filled messages, automatic `openedAt` tracking, and **Guest**-linked **RSVP** status.

**Blocked by:** 06: Public Invitation View, RSVP & Basic Watermark.

**Status:** ready-for-agent

- [ ] Server blocks **Guest List** additions on **Basic** and rejects entries beyond 100 on **Premium** (including CSV import batches); **Exclusive** allows unlimited entries.
- [ ] Each entry receives a unique short `code` resolving `/{slug}?g={code}` to that **Guest**'s name on the cover and pre-filling their **RSVP** identity.
- [ ] Opening a valid **Personalized Link** records `openedAt` without breaking public caching or failing for invalid codes (invalid codes fall back to generic greeting).
- [ ] Dashboard provides a 1-click WhatsApp share button with pre-filled greeting + link and shows opened and **RSVP** status per **Guest**.
