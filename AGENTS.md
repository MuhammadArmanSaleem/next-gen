# Next Gen engineering rules

## Product and design

- Next Gen is a technology consultancy. Never reintroduce the provisional Vektor Labs identity.
- Build from the design-token layer: colors, typography, spacing, radii, motion, breakpoints, and elevation belong in `src/design-tokens` and CSS custom properties.
- Keep the glassmorphism nav purposeful: it must preserve contrast, keyboard focus, reduced-motion behavior, and a clear active-page indicator.
- Use the approved Apple-inspired design principles when implementing frontend work: clarity, hierarchy, restraint, direct manipulation, and responsive polish. Do not copy another studio's artwork or content.
- Treat desktop, tablet, and mobile as first-class layouts. Check overflow and touch targets at each breakpoint.

## Code organization

- Centralize user-facing strings and navigation in `src/content`; do not bury copy inside large JSX trees.
- Centralize interfaces and domain types in `src/types`; use `satisfies` to keep content and components type-safe.
- Keep schemas in `src/schemas`, reusable UI in `src/components`, and side-effect helpers in `src/lib`.
- Prefer small, composable components over a single page component. Keep page orchestration separate from visual primitives and business logic.
- Use strict TypeScript. Do not introduce `any`, duplicated interfaces, or untyped object literals for shared data.
- Reuse existing dependencies. Add a dependency only when it removes meaningful complexity or supports an agreed requirement.

## Forms and states

- Use Formik for form state and Yup for schemas. Validate fields on the frontend before submission, and revalidate on the server when a backend exists.
- Show field-level errors after touch/submit, preserve values after recoverable failures, focus the first invalid field, and prevent duplicate submissions.
- Every async interaction needs intentional loading, success, empty, and error states. Use accessible status messaging and a toast only for transient feedback; do not use toasts as the only error channel.
- Never imply that a form or integration works until its backend contract is implemented and tested.

## Accessibility and quality

- Use semantic HTML, accessible names, keyboard-operable controls, visible focus, correct `aria-*` relationships, and meaningful alt text.
- Respect `prefers-reduced-motion`; animation must support hierarchy rather than block comprehension.
- Do not invent clients, metrics, testimonials, certifications, or case-study outcomes. Label concepts and placeholders clearly.
- Before handoff run `npm run typecheck`, `npm run build`, and `git diff --check`. Document browser or integration checks that could not run.

## Documentation and delivery

- Update the relevant `docs/` file in the same change as implementation. Keep `docs/PROJECT-STATUS.md`, `docs/TECH-STACK.md`, and feature notes aligned with reality.
- Keep PRs focused, describe verification results, and call out launch dependencies or intentionally deferred work.
