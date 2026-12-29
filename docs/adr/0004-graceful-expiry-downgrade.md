# Graceful feature downgrade after Active Period ends

When an **Invitation** passes its **Active Period** (6 months after the last event date for Basic, 12 months for Premium and Exclusive), the public URL remains accessible in a simplified read-only mode instead of returning a hard archive wall. **Digital Envelope**, **Live Streaming**, new **RSVP**/**Wishes** submissions, and dashboard editing/uploads are disabled, existing **Wishes** stay read-only, and the gallery is capped at 2 photos. After a 30-day grace period (following a reminder email via Resend), gallery files beyond the first 2 photos are permanently deleted from Cloudflare R2 to keep storage lean.

## Considered Options

- **Graceful downgrade (chosen)**: Keeps the link alive for couples while disabling gift collection and limiting gallery load to 2 photos.
- **Hard expiry wall**: Cheaper to store/serve, rejected because couples expect shared wedding links to still show basic event memories.
- **Full lifetime active**: Best buyer promise, rejected due to unbounded storage and maintenance cost.
