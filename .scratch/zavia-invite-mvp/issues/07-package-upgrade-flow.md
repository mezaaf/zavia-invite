# 07: Package Upgrade Flow

**What to build:** Allow a **Customer** with a **Published** **Basic** or **Premium** **Invitation** to upgrade to a higher **Package** by paying `(target_package_price - prior_package_price_paid) + Rp5.000 Admin Fee` via Midtrans Snap, immediately unlocking higher entitlements and extending `activeUntil` without losing any content, media, or **RSVP** data.

**Blocked by:** 05: Billing Checkout, Midtrans Snap & Publishing (Slug Lock).

**Status:** ready-for-agent

- [ ] Upgrade quote calculates `Math.max(0, targetPrice - totalPackagePricePaid) + 5000`; prior **Admin Fee** amounts are never credited toward the **Package** difference.
- [ ] Downgrade or same-tier purchase attempts are rejected server-side.
- [ ] Upon verified webhook settlement, `invitations.packageId` updates, `activeUntil` recalculates from the latest event date using the new tier's **Active Period**, and all existing content/media/slug remain intact.
- [ ] Automated tests verify upgrade math across `basic → premium`, `basic → exclusive`, and `premium → exclusive`.
