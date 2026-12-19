---
version: 1.0.0
name: AVIAN 2027 — The Crimson Serpent Kingdom
description: Royal baroque dark-luxury design system derived from the official AVIAN 2027 crimson serpent and golden crown crest for Annai Vailankanni Arts and Science College, Thanjavur.
colors:
  obsidian: "#080505"
  void: "#000000"
  surface: "#120B0B"
  surface-elevated: "#1A1010"
  crimson: "#920B0B"
  burgundy: "#380606"
  ruby: "#C51A18"
  gold: "#D4AF37"
  antique-gold: "#A67C32"
  champagne: "#F5DC9B"
  ivory: "#EEE5D5"
  ivory-muted: "#B8AC9B"
  header-neutral: "#FFFFFF"
  border-gold: "#A67C32"
  status-confirmed: "#D4AF37"
  status-pending: "#C5892B"
  status-rejected: "#C51A18"
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.01em
  display-section:
    fontFamily: Montserrat
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0.05em
  editorial-lg:
    fontFamily: Playfair Display
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label-royal:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  ui-heading:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  ui-body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  ui-label:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
  section: 112px
components:
  button-royal:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian}"
    typography: "{typography.label-royal}"
    rounded: "{rounded.xs}"
    padding: 16px
  button-outline-gold:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.champagne}"
    typography: "{typography.label-royal}"
    rounded: "{rounded.xs}"
    padding: 16px
  poster-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.xs}"
    padding: 24px
  admin-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.md}"
    padding: 24px
---

# AVIAN 2027 — Design System

## Overview
AVIAN 2027 (*The Crimson Serpent Kingdom*) is the flagship intercollegiate management meet organized by the Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur.

The visual system operates in two cohesive registers sharing one strict Obsidian + Crimson + Royal Gold palette:
1. **The Kingdom (Public Experience):** AAA cinematic dark-baroque luxury, engraved gold hairlines, crimson atmospheric depth, dramatic editorial typography, and restrained volumetric motion.
2. **The War Room (Registration, Participant Portal, Admin Dashboard):** High-contrast, fast, low-motion operational surfaces using Inter typography, zero scroll hijacking, and WCAG AA contrast on every form control and data table.

## Colors
- **Obsidian (`#080505`) & Void (`#000000`):** Dominant canvas across the entire platform.
- **Surface (`#120B0B`) & Elevated Surface (`#1A1010`):** Tonal elevation for posters, accordions, registration cards, and admin panels.
- **Crimson (`#920B0B`), Deep Burgundy (`#380606`), Ruby (`#C51A18`):** Atmospheric glow, active states, heritage accents, and error/rejection indicators.
- **Royal Gold (`#D4AF37`), Antique Gold (`#A67C32`), Champagne (`#F5DC9B`):** Primary CTAs, engraved borders, countdown numerals, verified badges, and highlights.
- **Royal Ivory (`#EEE5D5`) & Muted Ivory (`#B8AC9B`):** Primary and secondary body text achieving WCAG AA+ contrast against obsidian surfaces.
- **Header Neutral (`#FFFFFF`):** Dedicated static white institutional band for the official college banner at the top of public pages.

## Typography
- **Display Hero (`Playfair Display`):** Classic thick-contrast editorial serif for flagship titles (`THE THRONE AWAITS`, event hero titles, countdown numerals).
- **Section Headings (`Montserrat`):** Sharp, balanced geometric uppercase headings, royal navigation, buttons, and micro-labels.
- **Editorial Headings (`Playfair Display` Italic):** Taglines (*Master the Game, Not the Noise*), legacy manifesto quotes, and ceremonial subtitles.
- **Public Body & UI (`Inter`):** Ultra-crisp, universally legible sans-serif for rules, FAQs, schedules, event descriptions, forms, and UI labels.

## Layout
- Max container width: `1360px` (`max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8`).
- Full-width static institutional banner above a sticky `68px` obsidian navigation bar.
- Responsive breakpoints explicitly tested at `360px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px`.
- Public homepage uses distinct layout families per section (centered crest hero, monumental countdown grid, asymmetric editorial legacy, poster showcase grid, ceremonial treasure pedestal, vertical spine timeline, two-column rule codex, council honor roll, hall of champions podium, accordion FAQ, venue split, monumental CTA).

## Elevation & Depth
- No generic drop shadows or heavy glassmorphism.
- Depth is communicated through **tonal layering** (`#000000` -> `#080505` -> `#120B0B` -> `#1A1010`), **1px engraved antique-gold borders** (`rgba(166, 124, 50, 0.28)`), subtle inner top gold hairlines, and controlled crimson radial lighting.

## Shapes
- **Sharp Architectural Geometry:** Public cinematic surfaces use `2px` (`rounded-xs`) chamfered/engraved frames with optional corner filigree brackets.
- **Operational Surfaces:** Forms, modals, and admin panels use `6px` (`rounded-md`) corners for crisp scannability. Never mix pill buttons into sharp baroque layouts.

## Components
- **Official College Header:** Full-width `#FFFFFF` static band displaying `/assets/college-banner.png` at native aspect ratio (`object-contain`), zero cropping, zero animations.
- **Primary Royal CTA (`button-royal`):** Solid Royal Gold (`#D4AF37`) fill with Obsidian (`#080505`) text (contrast > 9:1), subtle metallic sheen on hover, single-line label.
- **Secondary Gold Outline (`button-outline-gold`):** Obsidian background, `1px` Antique Gold border, Champagne text, burgundy-tinted hover fill.
- **Competition Posters (`poster-card`):** Vertical/editorial competition posters with Roman numeral index, engraved inner border, event artwork/emblem frame, participation metadata, and clear View Details + Register actions.
- **Forms:** Always label above input, visible gold focus ring (`#D4AF37`), inline ruby error text (`#F06560` on dark for AA contrast), never placeholder-as-label.

## Do's and Don'ts
- **Do** preserve `/assets/college-banner.png` and `/assets/avian-crest.png` completely untouched (no recoloring, cropping, or distortion).
- **Do** honor `prefers-reduced-motion` across intro, particles, parallax, and GSAP ScrollTrigger animations.
- **Do** keep registration, participant portal, and admin routes fast and free of heavy cinematic effects.
- **Don't** use green, emerald, purple, violet, or neon cyberpunk colors anywhere in the platform.
- **Don't** invent unconfirmed dates, fees, prize amounts, or coordinator names — always read from centralized configuration / `site_settings`.
- **Don't** allow any button or nav item to wrap onto two lines on desktop.
