# 12: Admin Dashboard (Catalog, Pricing, Orders & Slug Override)

**What to build:** Role-protected Admin dashboard allowing authorized staff to manage **Template** catalog entries (name, thumbnail, tier, active toggle), update **Package** pricing, audit **Order** and Midtrans webhook records, moderate **Invitation** records, and override a locked `slug` post-publish.

**Blocked by:** 01: App Foundation, Auth (Email OTP + Admin) & Database Baseline; 02: Template Catalog & Public Preview; 05: Billing Checkout, Midtrans Snap & Publishing (Slug Lock).

**Status:** ready-for-agent

- [ ] Non-admin accounts receive 403/redirect on all Admin routes and mutations.
- [ ] Admin can create/edit/toggle active state and tier for **Template** catalog rows.
- [ ] Admin can update **Package** prices and view **Order** history with Midtrans settlement status and itemized **Admin Fee**.
- [ ] Admin can override a **Published** **Invitation** `slug` (with uniqueness check) while recording the update cleanly.
- [ ] Admin can view and moderate reported/abusive **Invitation** records.
