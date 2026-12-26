# Technical Stack

## Status
Homepage stack implemented below. Broader backend choices remain pending.

## Application
- Framework: Next.js 16 App Router (exact resolved version in package-lock.json).
- Language: TypeScript.
- Styling: plain CSS with responsive breakpoints and reduced motion.
- Component system: React components and Lucide icons.
- Forms and validation: Formik + Yup. The contact schema is prepared in `src/schemas/contact.ts`; submission remains intentionally deferred until a real contact endpoint is approved.
- Frontend architecture: token layer (`src/design-tokens`), centralized content (`src/content`), shared types (`src/types`), schemas (`src/schemas`), and reusable components (`src/components`).

## Backend
- API strategy: confirm.
- Server-side services: confirm.
- Background jobs: confirm if required.

## Data
- Database: confirm.
- ORM/query layer: confirm.
- File storage: confirm.
- Search/vector storage: confirm if required.

## Auth and security
- Authentication provider: confirm.
- Authorization model: confirm.
- Secrets and environment management: confirm.

## Delivery
- Hosting: confirm.
- CI/CD: GitHub Actions production build and TypeScript checks; deployment pending.
- Monitoring: confirm.
- Testing tools: confirm.

## Existing repository references
- Historical Stitch exports and ByteCorp references are preserved as research only; Next Gen's production identity and content are authoritative.
