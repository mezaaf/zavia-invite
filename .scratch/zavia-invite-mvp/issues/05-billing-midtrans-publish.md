# 05: Billing Checkout, Midtrans Snap & Publishing (Slug Lock)

**What to build:** One-time **Order** checkout via Midtrans Snap (behind a thin adapter) with itemized **Admin Fee** of Rp5.000 per transaction, SHA-512 webhook verification with idempotent settlement that transitions **Invitation** from **Draft** to **Published**, locks `slug` for non-admin edits, computes `activeUntil` from the latest event date, and sends a receipt email via Resend.

**Blocked by:** 03: Draft Invitation Editor & Live Preview (Basic Core).

**Status:** ready-for-agent

- [ ] Checkout creates an **Order** showing `package.priceIdr`, flat Rp5.000 **Admin Fee**, and exact total due, returning a Midtrans Snap token.
- [ ] Webhook handler rejects invalid SHA-512 signatures and handles duplicate settlement deliveries idempotently.
- [ ] Upon verified settlement, **Invitation** transitions to **Published**, `activeUntil` is set to latest event date + 6 months (`basic`) or + 12 months (`premium`/`exclusive`), and receipt email is sent via Resend.
- [ ] Server rejects `slug` changes on **Published** or **Expired** **Invitation** records for non-admin callers.
- [ ] Automated tests cover pricing math, invalid signature rejection, duplicate webhook idempotency, and slug lock.
