---
name: "BTCL Citizen-First Government Portal"
description: "Bilingual (Bangla & English), WCAG 2.2 AA accessible design system for Bangladesh Telecommunications Company Limited (BTCL)."
---

## Overview

The BTCL Government Website Redesign transforms Bangladesh Telecommunications Company Limited's national portal into a calm, citizen-first digital service hub. It preserves recognizable BTCL institutional green identity while replacing legacy clutter with clear typography, generous breathing room, and immediate access to broadband, telephone, billing, and official notices.

The visual direction is **Clean Institutional Modernism**: crisp white cards on a soft neutral-mint canvas, restrained 1px borders instead of heavy shadows, high-contrast bilingual typography (`Noto Serif Bengali` and `Inter`), and purposeful green reserved strictly for primary actions, active states, and institutional identity.

## Colors

The palette honors BTCL's official green heritage while meeting strict WCAG 2.2 AA contrast ratios across both Bangla and English text.

- **Primary & Dark Green (`primary`, `primary-dark`):** Reserved for primary CTAs, active navigation indicators, and the official government identity bar—never used as a full-bleed background across every section.
- **Light Green (`primary-light`):** Soft tinted container for icon wells, active filter chips, and restrained urgent notice callouts.
- **Neutral Surfaces (`background`, `surface`):** `#F5F7F6` page canvas paired with `#FFFFFF` elevated content cards and `#E2E8E3` hairline borders.
- **Text Hierarchy (`on-surface`, `on-surface-muted`):** Deep forest-charcoal `#17231C` for primary reading and `#647067` for metadata, timestamps, and secondary descriptions.

```yaml
colors:
  primary: "#087C3C"
  on-primary: "#FFFFFF"
  primary-dark: "#075C32"
  on-primary-dark: "#FFFFFF"
  primary-light: "#E9F5EE"
  on-primary-light: "#075C32"
  background: "#F5F7F6"
  on-background: "#17231C"
  surface: "#FFFFFF"
  on-surface: "#17231C"
  surface-muted: "#EDF2E9"
  on-surface-muted: "#647067"
  border: "#E2E8E3"
  border-strong: "#C3C8C0"
  status-urgent: "#BA1A1A"
  on-status-urgent: "#FFFFFF"
  status-urgent-bg: "#FFEDEA"
  on-status-urgent-bg: "#93000A"
  status-info: "#075C32"
  on-status-info: "#FFFFFF"
  focus-ring: "#087C3C"
```

## Typography

A bilingual typographic system pairing **Noto Serif Bengali** (for crisp Bengali conjuncts and vowel signs) with **Inter** (for English copy, Latin numerals, and reference codes). Every screen loads both Google Fonts so mixed Bangla–English content renders seamlessly. Font stacks put Inter first, so English uses Inter and Bangla glyphs fall back to Noto Serif Bengali within the same text.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Noto Serif Bengali"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Noto Serif Bengali"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Serif Bengali"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Serif Bengali"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Serif Bengali"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop screens use a **1440px frame** with a centered **1200px max-width** 12-column content grid and generous horizontal breathing room (`24px`–`32px` gutters). Mobile screens target a **390px viewport** with `16px` horizontal page padding and single-column or 2-column compact grids. All spacing follows a strict `4px` / `8px` rhythmic grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-mobile: 32px
  page-margin: 24px
  page-margin-mobile: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal surface separation** (`#F5F7F6` page background vs. `#FFFFFF` content cards) and crisp `1px solid #E2E8E3` borders rather than heavy drop shadows. Interactive cards use a subtle hover border shift (`#C3C8C0` or `#087C3C`) and minimal ambient shadow only on elevated popovers or drawers. Glassmorphism and backdrop blurs are strictly avoided.

## Shapes

Consistent **8px–12px** corner radii give the portal a modern, approachable civic feel without looking playful or generic. Buttons, inputs, and badges use `8px` (`DEFAULT`); service cards, notice containers, and hero panels use `12px` (`lg`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are understated and strictly respect `prefers-reduced-motion`. Interactive controls respond within `150ms` using color and border shifts only—no decorative looping animations, no bouncing badges, and no layout-shifting transforms.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  drawer-toggle:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, respectful, and citizen-oriented. Lead with what the citizen can do (e.g., "Explore Services", "Pay Monthly Bill", "Search Official Notices") rather than bureaucratic jargon.
- **Bilingual clarity:** Primary institutional identity and official notice titles appear in Bangla with clear English equivalents or navigation support. Never truncate long Bangla notice titles—allow natural multi-line wrapping.
- **Data integrity:** Never invent government policies, phone numbers, package prices, or official names. Clearly distinguish any sample/placeholder metadata from verified official BTCL records.
- **Accessibility:** All interactive targets maintain at least `44px × 44px` touch area where practical, visible `2px` focus rings, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), and status indicators that pair color with icons and text labels.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
