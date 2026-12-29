# Templates are authored internally as code components

All **Template** designs are built by the internal team as UI components deployed with the application, rather than uploaded by third-party designers or constructed in an admin visual builder. This keeps rendering fast, type-safe, and responsive across mobile devices while avoiding sandboxed theming engines before the product has validated market demand.

## Considered Options

- **Internal code components (chosen)**: Full layout polish, reliable mobile UX, simple catalog management in Admin (name, thumbnail, **Package** tier, active toggle).
- **Third-party template marketplace / uploader**: Scales variety externally, rejected for MVP due to security, quality-control, and engine complexity.
