---
name: Obsidian Engineering
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353942'
  surface-container-lowest: '#0a0e16'
  surface-container-low: '#181c24'
  surface-container: '#1c2028'
  surface-container-high: '#262a33'
  surface-container-highest: '#31353e'
  on-surface: '#dfe2ee'
  on-surface-variant: '#bec8d2'
  inverse-surface: '#dfe2ee'
  inverse-on-surface: '#2c3039'
  outline: '#88929b'
  outline-variant: '#3e4850'
  surface-tint: '#89ceff'
  primary: '#89ceff'
  on-primary: '#00344d'
  primary-container: '#0ea5e9'
  on-primary-container: '#003751'
  inverse-primary: '#006591'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#bcc7de'
  on-tertiary: '#263143'
  tertiary-container: '#919cb2'
  on-tertiary-container: '#293446'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c9e6ff'
  primary-fixed-dim: '#89ceff'
  on-primary-fixed: '#001e2f'
  on-primary-fixed-variant: '#004c6e'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#0f131c'
  on-background: '#dfe2ee'
  surface-variant: '#31353e'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '500'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies the ethos of quiet technical luxury, surgical precision, and architectural discipline tailored for an elite modern engineering studio. It serves senior systems architects, technical founders, and enterprise engineering leaders who value high-signal utility over ornamental noise.

The visual direction draws from high-end Swiss structuralism crossed with modern developer-centric minimalism (reminiscent of Linear and Vercel). The aesthetic rejects cyber-clichés, neon glows, faux coordinates, and sci-fi telemetry. Instead, it relies on strict grid discipline, micro-refined borders, deep obsidian and charcoal tones, and deliberate typography to project confidence, stability, and enduring computational craft.

## Colors

The palette is anchored in rich, abyssal slate tones rather than pure black, providing deep optical comfort and chromatic stability.

- **Canvas & Surface Architecture**:
  - Base Ground: `#0B0F17` (Deep Obsidian Canvas)
  - Card & Container Surface: `#111622` (Subtle Structural Layer)
  - Elevated Container / Hover Surface: `#182030` (Interacting Layer)
  - Ghost Borders & Dividers: `#1E293B` or `rgba(255, 255, 255, 0.08)`
- **Accents & Signals**:
  - Primary Electric Accent: `#0EA5E9` (Direct, purposeful focus; restricted strictly to primary actions, interactive highlights, and terminal status indicators)
  - Secondary Accent: `#38BDF8` (Focused states, precision micro-indicators, interactive links)
  - Structural Neutral: `#1E293B` (Subtle frame outlines, inactive chips, subdued tracks)
- **Text & Contrast Hierarchy**:
  - Primary Text: `#FFFFFF` (High contrast, crisp legibility)
  - Secondary Text: `#CBD5E1` (Metadata, documentation body, structural subtitles)
  - Tertiary / Muted Text: `#94A3B8` (Captions, helper details, key labels)

## Typography

Typography relies on a disciplined typographic triad:

1. **Space Grotesk** commands headlines and titles with technical geometry and modern rhythm without feeling decorative.
2. **Geist** handles long-form paragraphs, descriptions, and functional UI data with neutral legibility and compact density.
3. **JetBrains Mono** governs meta badges, status indicators, code snippets, and structural annotations with absolute spatial alignment.

All uppercase labels must utilize expanded letter-spacing (`0.02em` to `0.05em`) to ensure legibility across deep backgrounds. Avoid text-shadows, glow filters, or high-contrast chromatic aberration.

## Layout & Spacing

The layout is built upon an architectural 12-column fluid grid system pinned to a maximum content container width of 1280px.

- **Breakpoints**:
  - Desktop (`≥1024px`): 12 columns, 24px (`1.5rem`) gutters, 48px (`3rem`) page margins.
  - Tablet (`768px – 1023px`): 8 columns, 20px gutters, 32px margins.
  - Mobile (`<768px`): 4 columns, 16px (`1rem`) gutters, 20px (`1.25rem`) margins.

- **Spacing Cadence**:
  Whitespace is treated as an active structural material. Component internals use compact multiples of 4px/8px (`space-xs` through `space-md`), while layouts and structural panels employ wide, rhythmic separations (`space-lg`, `space-xl`) to establish calm composure and reduce cognitive clutter.

## Elevation & Depth

Visual hierarchy is constructed through tonal layering and low-contrast perimeter definition rather than dramatic drop shadows:

- **Surface-Tiers**:
  - Ground Tier (`#0B0F17`): Base page backdrop.
  - Surface Tier (`#111622`): Interactive cards, sidebar modules, and structural sections.
  - Floating / Elevated Tier (`#182030`): Menus, popovers, and floating drawers.

- **Borders & Outlines**:
  Elevations are reinforced with 1px hair-thin borders using `#1E293B` or `rgba(255, 255, 255, 0.08)`. Never use harsh, thick outlines.
  
- **Shadow Philosophy**:
  Shadows are restrained and tinted:
  - Default Elevated: `0 4px 20px -2px rgba(0, 0, 0, 0.55), 0 1px 2px 0 rgba(0, 0, 0, 0.40)`.
  - Focused / Active State: A razor-thin highlight `0 0 0 1px #0EA5E9` without outer blur or bloom effects.

## Shapes

The design system maintains a calibrated "Soft" shape philosophy (`roundedness: 1`). Radii are tight, crisp, and mechanical:

- Standard controls (Buttons, inputs, chips): `4px` (`0.25rem`).
- Structural panels and cards (`rounded-lg`): `8px` (`0.5rem`).
- Modals, major overlay surfaces, and nested groups (`rounded-xl`): `12px` (`0.75rem`).

Circular/pill silhouettes are strictly prohibited except for small status indicator dots (e.g., active telemetry nodes). This preserves an architectural, deliberate silhouette across all viewports.

## Components

- **Buttons**:
  - *Primary*: Background `#0EA5E9`, text `#0B0F17` or `#FFFFFF`, font weight 500, height 36px, horizontal padding `space-md`, border-radius 4px. Hover shifts background to `#38BDF8` without drop shadows.
  - *Secondary / Outline*: Background transparent, border 1px solid `rgba(255, 255, 255, 0.12)`, text `#FFFFFF`. Hover transitions background to `rgba(255, 255, 255, 0.05)` and border to `#CBD5E1`.
  - *Ghost / Minimal*: Background transparent, text `#94A3B8`. Hover text transitions to `#FFFFFF`.

- **Input Fields**:
  - Background `#0B0F17`, 1px border `#1E293B`, 4px border-radius, font family Geist, text `#FFFFFF`.
  - Placeholder text `#94A3B8`.
  - Focus state applies a crisp 1px perimeter border `#0EA5E9` with zero ambient ring blur.

- **Chips & Badges**:
  - Built with JetBrains Mono (`label-sm` or `label-md`).
  - Structural metadata chip: Background `#182030`, border 1px solid `rgba(255, 255, 255, 0.08)`, text `#94A3B8`, padding `2px 8px`.
  - Active status chip: Text `#38BDF8`, paired with a solid 6px `#0EA5E9` dot.

- **Cards & Architectural Panels**:
  - Background `#111622`, 1px perimeter border `#1E293B`, border-radius 8px, padding `space-lg`.
  - Interactive hover state: Smoothly transitions border color to `rgba(255, 255, 255, 0.18)` and surface background to `#182030`.

- **Checkboxes & Radios**:
  - Custom 16px square (checkbox) or circle (radio), border 1px solid `#1E293B`, background `#0B0F17`.
  - Checked state: Fill `#0EA5E9`, indicator icon in `#0B0F17`.

- **Lists & Data Tables**:
  - Horizontal separator lines: 1px solid `rgba(255, 255, 255, 0.06)`.
  - Header cells: JetBrains Mono (`label-sm`), uppercase, color `#94A3B8`.
  - Data rows: Geist (`body-md`), text `#CBD5E1`. Hover states subtle background tint `rgba(255, 255, 255, 0.02)`.

- **Engineering Additions (Metric & Key-Value Blocks)**:
  - Metric Block: Top label in `label-sm` (`#94A3B8`), value in Space Grotesk `headline-lg` (`#FFFFFF`), sub-metric in `label-sm` (`#0EA5E9`).