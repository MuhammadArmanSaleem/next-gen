---
name: "Vektor Bold (ByteCorp Aesthetic)"
description: "High-contrast, energetic tech consulting design system inspired by the ByteCorp aesthetic: stark chalk, obsidian ink, electric cobalt, and signal crimson with Space Grotesk display typography."
---

## Overview

Vektor Bold channels the **ByteCorp Studio** aesthetic: high-contrast editorial boldness paired with disciplined engineering precision. Designed as a fresh, energetic alternative for a full-spectrum tech consulting firm, it uses stark tonal reversals—jumping between crisp chalk surfaces, deep obsidian bands, and electric cobalt blocks—driven by oversized **Space Grotesk** headlines and **Space Mono** telemetry.

## Colors

High-contrast color blocking replaces soft neutrality. **Electric Cobalt** (`#0037B0` / `#1D4ED8`) commands primary actions and featured discipline panels, **Obsidian Ink** (`#11131B`) anchors dark high-impact sections, and **Signal Crimson** (`#8F000B` / `#E42C2A`) highlights active states and live system indicators.

```yaml
colors:
  brand-cobalt: "#1D4ED8"
  brand-crimson: "#E42C2A"
  brand-obsidian: "#11131B"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#EFF2FF"
    secondary: "#4D5B94"
    on-secondary: "#FFFFFF"
    secondary-container: "#DCE1FF"
    on-secondary-container: "#1D2C63"
    tertiary: "#8F000B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#BB0112"
    on-tertiary-container: "#FFDAD6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#11131B"
    surface: "#FAF8FF"
    surface-dim: "#D9D9E5"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E8E7F3"
    surface-container-highest: "#E2E1ED"
    on-surface: "#11131B"
    surface-variant: "#E0E1F4"
    on-surface-variant: "#434655"
    outline: "#6E7080"
    outline-variant: "#C4C5D7"
    inverse-surface: "#11131B"
    inverse-on-surface: "#FAF8FF"
    inverse-primary: "#B7C4FF"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#EFF2FF"
    secondary: "#B7C4FF"
    on-secondary: "#1D2C63"
    secondary-container: "#35437B"
    on-secondary-container: "#DCE1FF"
    tertiary: "#FFB4AB"
    on-tertiary: "#690005"
    tertiary-container: "#BB0112"
    on-tertiary-container: "#FFDAD6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E2E1ED"
    surface: "#11131B"
    surface-dim: "#11131B"
    surface-bright: "#373942"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#1A1B23"
    surface-container: "#1E1F27"
    surface-container-high: "#282932"
    surface-container-highest: "#33343D"
    on-surface: "#E2E1ED"
    surface-variant: "#434655"
    on-surface-variant: "#C4C5D7"
    outline: "#8E90A0"
    outline-variant: "#434655"
    inverse-surface: "#E2E1ED"
    inverse-on-surface: "#11131B"
    inverse-primary: "#2151DA"
```

## Typography

An expressive, high-impact technical pairing: **Space Grotesk** for tight, geometric display statements, **Instrument Sans** for clean editorial body copy, and **Space Mono** for discipline indices, metrics, and interactive blueprint controls.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 66px
    letterSpacing: -1.8px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.8px
  display-md:
    fontFamily: "Space Grotesk"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -1.1px
  display-md-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

An **Asymmetric 12-Column Editorial Grid** (`max-w-7xl`) with bold vertical section transitions—alternating between Stark Chalk, Obsidian Ink, and Electric Cobalt bands. Built on a crisp 8px spacing rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 88px
  page-margin: 24px
```

## Elevation & Depth

**High-Contrast Flat Color Blocking.** Zero soft drop shadows. Hierarchy comes from stark tonal contrast (Chalk vs. Obsidian vs. Electric Cobalt) and crisp `1px` structural borders.

## Shapes

Razor-sharp studio geometry: `2px` default radius for cards, buttons, and inputs, and `0px` for full-bleed architectural bands. Pill radii (`9999px`) are reserved for live status dots.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  full: 9999px
```

## Motion & Micro-interaction

Energetic, snappy transitions (`140ms`) on interactive discipline cards, buttons, and asymmetric split panels, paired with smooth section transitions (`400ms`) that respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  section-transition:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Bold, accountable, and direct ("One team. No handoffs.", "Built to run at scale.").
- **Capitalisation:** Sentence case for headings and body; uppercase monospace (`Space Mono`) for discipline indices (`01 / AI & DATA`, `02 / ENGINEERING`).
- **Button & action labels:** Direct action verbs (`Start a 30-min brief`, `Inspect discipline`, `Lock in time slot`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
