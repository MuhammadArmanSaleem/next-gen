# Product and System Architecture

## 1. Architecture principles
- Keep boundaries explicit.
- Prefer reversible decisions.
- Separate product domains from infrastructure.
- Make authorization and data ownership visible.

## 2. Product areas
> To be defined.

## 3. Roles and permissions
> To be defined.

## 4. Primary user flows
> To be defined.

## 5. System context
> To be defined.

## 6. Application boundaries
> To be defined.

## 7. External systems and integrations
> To be defined.

## 8. Runtime and deployment topology
> To be defined.

## 9. Cross-cutting concerns
- Authentication
- Authorization
- Validation
- Error handling
- Observability
- Accessibility
- Internationalization

## 10. Open architectural decisions
> To be completed.
# Product architecture

## Route map

The site uses a shared shell with a homepage overview and dedicated capability routes:

- `/` — positioning, selected explorations, process, and primary CTA.
- `/engineering`, `/ai`, `/security`, `/studio` — service-specific pages rendered from typed content.
- `/about` — company principles and founding-member placeholder.
- `/contact` — validated enquiry form prepared for a real submission endpoint.

Shared navigation lives in `src/components/site-header.tsx`; service page presentation lives in `src/components/service-page.tsx`; content remains in `src/content`.

The navigation uses the current pathname for its active pill and `aria-current`. App-level loading and not-found states are defined in `src/app/loading.tsx` and `src/app/not-found.tsx`.
