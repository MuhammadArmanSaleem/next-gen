# Homepage implementation — 2026-12-26

## Scope and product direction

Next Gen is the confirmed brand and is a tech consultancy. The original Stitch exports used a provisional Vektor Labs name; those files remain historical references. This increment implements only its homepage. The ByteCorp references inform scale, visual storytelling, and progressive disclosure; artwork and compositions are original.

## Architecture and stack

Next.js App Router, React, TypeScript, plain CSS, Lucide icons, Formik, and Yup. Design tokens are centralized in `src/design-tokens` and `src/app/tokens.css`; copy is in `src/content`; shared interfaces are in `src/types`; validation is in `src/schemas`. `page.tsx` owns orchestration and local navigation/discipline state. No database, credentials, or API are required. The page is statically prerenderable.

## Engineering rules applied

`AGENTS.md` is the source of truth for implementation conventions. This increment applies token-first styling, centralized strings and types, accessible interaction states, reduced motion, responsive layouts, and explicit concept labeling. Formik/Yup are installed and the contact schema is ready, but no fake submission flow was added before a real endpoint exists.

## Navigation and accessibility

Home, Disciplines, Explorations, and Contact target real homepage sections. IntersectionObserver synchronizes the active glass pill as users scroll. Active-state changes animate the indicator using squash/stretch while keeping labels stable. Mobile uses a disclosure menu with aria-expanded and section links. Native buttons control discipline expansion. Skip link, focus styles, semantic headings, and reduced-motion styling are included.

## Visual system

Off-white #f6f6f2, near-black #17191b, cobalt #254bff. Manrope display typography and DM Sans body typography, with Arial fallbacks. Section spacing scales between 60px and 100px. Original CSS orbital rings form the hero and discipline visual. Glass is reserved for navigation. The product previews are responsive HTML/CSS illustrations, labeled as concepts rather than client work.

## Content and integration boundaries

No inherited sample revenue, certifications, client logos, or fabricated testimonials are published. Pulse and Thread are clearly identified as concept explorations. The contact link targets the project owner's GitHub profile. Supplying a business contact address is a launch dependency. Booking and submission backends are not implemented.

## Verification results

- Production build and TypeScript passed after the final navigation/contact refinements.
- Browser interaction verification is pending: the local Chromium executable is missing and the browser download returned HTTP 403. Do not treat responsive behavior or animations as visually approved yet.
- CI runs installation, production build, and TypeScript for pull requests.

## Review checklist

- Verify production build and TypeScript.
- Check desktop and mobile overflow and anchor targets.
- Check discipline switching, navigation tracking, and mobile menu.
- Check keyboard focus and reduced motion.
- Replace GitHub profile contact destination with a business contact before public launch.
- Add genuine portfolio material as it becomes available.

## Remaining app work

Dedicated discipline, work, and contact routes; verified project content; contact backend and booking integration. Existing planning documents remain discovery scaffolds; this document records implemented behavior without inventing a broader product scope.
