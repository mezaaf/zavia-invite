# 04: Media Uploads via Cloudflare R2 (Photos & Custom Audio)

**What to build:** Direct browser-to-Cloudflare-R2 uploads using server-issued presigned URLs for gallery photos and custom background music, strictly validating MIME type, file size, and **Package** quotas server-side, with reorder and delete support in the dashboard editor.

**Blocked by:** 03: Draft Invitation Editor & Live Preview (Basic Core).

**Status:** ready-for-agent

- [ ] Photo uploads accept JPG/PNG/WebP up to 2 MB and enforce max gallery counts per **Package** (`basic`: 2, `premium`: 10, `exclusive`: 20) server-side.
- [ ] Custom MP3 uploads accept MP3 up to 5 MB and are blocked for `basic` **Invitation** records server-side.
- [ ] **Customer** can reorder and delete gallery photos and replace/remove custom audio; live preview reflects changes immediately.
- [ ] Automated tests verify quota, MIME, and size rejections without relying on UI validation alone.
