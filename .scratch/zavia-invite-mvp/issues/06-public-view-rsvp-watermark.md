# 06: Public Invitation View, RSVP & Basic Watermark

**What to build:** Public mobile-first `/{slug}` **Invitation** page accessible by **Guest** without login, displaying the cover with special opening note, live countdown, event schedule with Google Maps directions and `.ics` *Add to Calendar*, background music player, **Basic**-only watermark, strict generic greeting (ignoring arbitrary `?to=`), rate-limited **RSVP** submission, and dashboard **RSVP** export.

**Blocked by:** 04: Media Uploads via Cloudflare R2 (Photos & Custom Audio); 05: Billing Checkout, Midtrans Snap & Publishing (Slug Lock).

**Status:** ready-for-agent

- [ ] Opening `/{slug}` for a **Published** **Invitation** renders cover, special welcome note modal/panel, couple profiles, quote, live countdown, all schedules with Google Maps link & `.ics` download, gallery, and music without requiring login.
- [ ] **Draft** invitations are not publicly readable by non-owners.
- [ ] Arbitrary `?to=` query parameters are ignored; without a valid **Guest List** token, the greeting displays generically (*"Bapak/Ibu/Saudara/i"*).
- [ ] Zavia Invite footer watermark appears only on **Basic** invitations and is hidden on **Premium** and **Exclusive**.
- [ ] **Guest** can submit **RSVP** (`attending` / `declined` / `maybe` + guest count) with IP/invitation rate limiting; **Customer** can view and export **RSVP** records as CSV in the dashboard.
