# Design System and Reference Notes

## Reference and scale

The design was recreated from a supplied screenshot:

- Original file: 333 × 1600 px
- Rendered page reference: 1440 × 6919 CSS px
- Conversion: original px × **4.324** ≈ CSS px
- Content container: **1068 px** wide, left edge at **x = 186** on a 1440 viewport
- Local reference crops are kept in `.ref/` during development and are **not committed**

The live `hihobbes.com` site has since been redesigned with Framer and does not match the screenshot. Do not use the current live site as a source of truth for this recreation.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0f0e0d` | Page base, navbar, footer |
| `--bg-soft` | `#131210` | Soft dark panels |
| `--bg-card` | `#141312` | Dark cards, mobile menu |
| `--ink` | `#f4f4f2` | Primary text on dark |
| `--ink-soft` | `rgba(255,255,255,.62)` | Secondary copy |
| `--ink-muted` | `rgba(255,255,255,.46)` | Supporting copy |
| `--ink-faint` | `rgba(255,255,255,.30)` | Inactive labels |
| `--light-bg` | `#f7f7f9` | Light band |
| `--light-card` | `#ffffff` | Light cards |
| `--light-ink` | `#161615` | Primary text on light |
| `--blue` | `#317eff` | Accent, selected tabs, links |
| `--green` | `#35d39a` | Positive states, check marks |
| `--amber` | `#e9bf5a` | Booked / warning states |
| `--violet` | `#a988ff` | Secondary accent |

Dark surfaces use white at low alpha for borders (`rgba(255,255,255,.07–.14)`) and light surfaces use black at low alpha.

## Typography

The primary face is **SF Pro Display**, self-hosted from `public/fonts`:

| Face | Weights | Usage |
| --- | --- | --- |
| SF Pro Display Regular | 400 | Headlines, body, navigation, buttons |
| SF Pro Display Medium | 500–600 | Badges, active labels, small emphasis |
| Geist | 100–900 variable | Testimonial quotes only |

Key sizes at 1440 px:

| Role | Size / line-height / tracking |
| --- | --- |
| Hero display | 58 px / 1.02 / −0.045em (clamped from 40 px) |
| Section heading (`.h2`) | 30 px / 1.155 / −0.01em |
| Statement lines | 36 px / 1.2 / −0.04em, 158 px left offset |
| Card heading (`.h3`) | 17 px / 1.2 / −0.026em |
| Body copy | 11–14 px depending on density |
| Testimonial quote | 19.2 px / 26 px / −0.015em (Geist) |
| Badge | 9.5 px / 1 / 0.005em |
| Button | 11.5 px / 1 / −0.005em |

Font smoothing is antialiased; kerning, ligatures, and contextual alternates are enabled on `body`.

## Layout and spacing

- `.container` = `min(100% - 2 × --pad, 1068px)`; `--pad` is `clamp(20px, 4.5vw, 40px)`.
- Default section rhythm uses `--section-y` (`clamp(64px, 6.4vw, 92px)`), overridden per section to match the reference.
- Cards use 10–17 px radii; pills and CTAs are fully rounded.
- Borders are hairline (1 px) and intentionally low contrast.
- Elevation is soft and shallow: large blur, low opacity, plus a 1 px inner highlight.

## Section design notes

### Hero

- Full-bleed mountain/cloud WebP, `object-position: center 38%`, with a faint 6% top vignette.
- Centered display headline, short subline, two CTAs, then a six-column customer logo strip.
- No entrance scale on the background; motion is limited to reveal states.

### Statement

- Four separate paragraphs, not one block, so each line can reveal independently.
- Lines start at 13% opacity with a 3.4 px blur and sharpen on scroll.
- Final line is slightly warmer (`#f3f2ef`) to read as the conclusion.

### How It Works

- Two-column body: 0.87fr step list / 1.6fr preview, 24–28 px gap at desktop.
- Four step rows with hairline separators; active row is white, inactive rows are 30% white.
- Preview card is a 673 × 434 px landscape card. The inner app panel is inset `10% 7.5% 9%`, giving a ~44 px top margin like the reference.
- Details sit at the bottom of the step column above a two-segment progress bar.

### Testimonials

- Masked horizontal rail with 110 px edge fades.
- 437 px cards, 16 px gaps, 1068 px viewport, rail shifted left by 86 px.
- Third card intentionally clips at the right edge, matching the reference crop.

### Outcomes

- Three white cards over the light band, each `aspect-ratio: 1.24 / 1` (~270 px tall at desktop).
- Card 1 is a workflow preview; card 2 is a calendar/booking card; card 3 is a stat card with green accent.

### Getting Started

- Four top tabs with a thin active underline and 60 px descriptions.
- Product panel below uses the mountain image as a backdrop with a dark, blurred app surface.
- Tabs support click and Arrow/Home/End keyboard navigation.

### Use Cases

- Three white cards at 30 px gap, minimum height 200 px.
- Tag pill at the top, heading and copy anchored to the bottom via `margin-top: auto`.

### Comparison

- Four columns: capability, Hobbes, legacy demo tools, DIY.
- Column widths: 19.43% / 26.72% / 26.72% / 27.13%; rows fixed at 47 px.
- Header row uses the dark card treatment; the Hobbes column is highlighted with a light blue tint.

### FAQ

- Dark full-bleed FAQ band with a mountain background and heavy dark overlay.
- Left column: active question (large), follow-up pills; right column: answer bubble with audio control.
- Desktop answer row is 412 px wide; pills use 13 px gaps.
- Section min-height 513 px with 66 px / 112 px internal padding at desktop.

### Contact CTA

- Two-column closing section: large heading left, small supporting copy and actions right.
- Copy is 11 px at 33% white; primary button is 30 px tall with 19 px horizontal padding.
- Actions gap is 40 px; right column is bottom-aligned with the heading.

### Footer

- Brand block left, two link columns right.
- Giant “Hobbes” wordmark is 6% white, `scaleX(1.364)` on desktop, font-size `clamp(150px, 16.45vw, 237px)`.
- Wordmark is left-shifted 18 px on desktop and reset to `left: 0` below 800 px so it fits.
- Copyright sits on its own line with generous top padding.

## Responsive behavior

| Breakpoint | Main changes |
| --- | --- |
| ≤ 1050 px | How It Works stacks preview above steps; tab labels simplify |
| ≤ 1020 px | Getting Started tabs compress |
| ≤ 980 px | Nav switches to mobile menu; FAQ stacks; hero spacing tightens |
| ≤ 850 px | Use Cases and other three-column grids become one column |
| ≤ 800 px | Statement loses left offset; footer becomes single column; wordmark scales in `vw` |
| ≤ 640 px | Hero type and buttons shrink; sections reduce vertical padding; FAQ answer row becomes full width |
| ≤ 480 px | Footer wordmark uses 21vw; smallest type/padding tier |

Verified viewport widths: **390**, **768**, **1440**.

## Motion

- Shared easing: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`.
- Reveals: 500–700 ms opacity/translate, 60–150 ms stagger via `--reveal-delay`.
- Hover: 1–3 px lift, border/opacity shifts, 250–450 ms.
- No infinite/ambient animation except subtle live-status dots in product mockups.
- `prefers-reduced-motion` removes transforms, blur, smooth scrolling, and reveal delays.

## Known deviations

- The reference preview art is blurred/low-resolution; the inner app panel is an approximation at near-identical bounds, not a pixel copy of the original product UI.
- Footer column type and copyright are within ~1–2 px of the reference.
- At 1440 px the How It Works card is 4 px lower than the reference (1668 vs 1664) due to section flow; internal proportions match.
- The reference is a single static image; hover, focus, mobile-menu, and tab states were designed to feel consistent rather than copied from unseen states.
