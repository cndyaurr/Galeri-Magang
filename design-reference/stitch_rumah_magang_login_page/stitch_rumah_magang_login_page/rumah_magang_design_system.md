---
name: "Rumah Magang Design System"
description: "Warm, grounded editorial design system for Rumah Magang—an Indonesian academic and career internship platform supporting Light and Dark themes."
---

## Overview

Rumah Magang connects university students and fresh graduates with meaningful internship and career development opportunities. The visual language balances academic credibility with approachable warmth: grounded charcoal typography, warm terracotta calls to action, olive green and golden yellow accents, and generous whitespace across both Light Mode and Dark Mode.

The design style is **Modern Editorial Minimalism**: clean card surfaces, subtle borders, soft ambient shadows, rounded interactive controls, and crisp typographic hierarchy without excessive gradients or visual clutter.

## Colors

The palette preserves Rumah Magang's exact Light and Dark brand tokens, paired with warm neutral surfaces and accessible foregrounds that clear WCAG AA (4.5:1) contrast.

- **Light Mode:** Warm off-white cream canvas (`#FAF6F2`) with crisp white cards (`#FFFFFF`), warm terracotta primary (`#A85F46`), olive green secondary (`#78845B`), warm golden yellow tertiary (`#DDBB69`), and dark charcoal neutral (`#302C28`).
- **Dark Mode:** Deep charcoal canvas (`#1A1816`) with elevated dark surfaces (`#24211E`), soft terracotta primary (`#D97B5E`), warm golden yellow secondary (`#E5C370`), muted olive green tertiary (`#8B9A6D`), and readable warm off-white text (`#F5F0EB`).

```yaml
colors:
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#A85F46"
    on-primary: "#FFFFFF"
    primary-hover: "#904C34"
    secondary: "#78845B"
    on-secondary: "#161616"
    tertiary: "#DDBB69"
    on-tertiary: "#251A00"
    neutral: "#302C28"
    surface: "#F6ECE0"
    on-surface: "#302C28"
    surface-container: "#FFFFFF"
    on-surface-container: "#302C28"
    surface-container-low: "#F2E8DC"
    on-surface-container-low: "#302C28"
    surface-variant: "#E9E1DB"
    on-surface-variant: "#635D59"
    outline: "#7C7671"
    outline-variant: "#E3DAD3"
  dark:
    primary: "#D97B5E"
    on-primary: "#1A1816"
    primary-hover: "#EB9679"
    secondary: "#E5C370"
    on-secondary: "#1A1816"
    tertiary: "#8B9A6D"
    on-tertiary: "#151F02"
    neutral: "#1A1816"
    surface: "#1A1816"
    on-surface: "#F5F0EB"
    surface-container: "#24211E"
    on-surface-container: "#F5F0EB"
    surface-container-low: "#2C2824"
    on-surface-container-low: "#F5F0EB"
    surface-variant: "#34302C"
    on-surface-variant: "#B1AAA4"
    outline: "#96908A"
    outline-variant: "#3D3833"
```

## Typography

Headings and form labels use **Plus Jakarta Sans** for crisp geometric warmth, while body copy and helper text use **Inter** for effortless screen legibility. All icons are rendered as clean, minimal inline **SVG** icons—never emojis or icon fonts.

Icons: Inline SVG

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

The layout uses a responsive **12-column Fluid Grid** on desktop (`>=1024px`) for split-screen authentication and dashboard views, collapsing gracefully to a single-column centered layout on tablet (`768px`) and mobile (`390px`). Spacing follows a strict **4px / 8px** rhythmic scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal surface contrast** and **low-contrast hairline outlines** (`outline-variant`), complemented by soft, warm ambient shadows on primary cards in Light Mode (`shadow-sm` / `0 8px 30px -12px rgba(48, 44, 40, 0.08)`). In Dark Mode, elevation relies on subtle surface stepping (`#1A1816` to `#24211E`) and crisp borders rather than heavy shadows. Avoid glassmorphism and excessive gradients.

## Shapes

Interactive controls and containers use approachable, medium-rounded corners so the interface feels modern and inviting without appearing overly playful.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are understated and responsive. Button hover, focus rings, password visibility toggles, and theme switching animate smoothly over `150ms`–`200ms` using `ease-out` timing, honoring `prefers-reduced-motion`. Only `color`, `background-color`, `border-color`, `opacity`, and `transform` are animated.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Rumah Magang speaks in **warm, clear, encouraging Indonesian** suited for an academic and career platform:

- **Tone of voice:** Profesional, ramah, dan mendukung (never stiff or overly casual).
- **Capitalisation:** Sentence case for headings, labels, and helper copy (`Masuk ke akunmu`, `Ingat saya`, `Lupa kata sandi?`).
- **Action labels:** Clear, concise verbs (`Masuk`, `Masuk dengan Google`, `Daftar di sini`).
- **Icons:** Strictly minimal inline SVGs; never use emojis.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
