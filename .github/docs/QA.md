# QA Report

Last full verification: **2026-11-15**

## Build

```text
next build (Next.js 16.4.6, Turbopack)
✓ Compiled successfully
✓ TypeScript passed
✓ Static pages generated (/, /_not-found)
```

Result: **passing**.

## Production deployment

| Check | Result |
| --- | --- |
| Platform | Vercel, project `iamrohitv/hobbesite` |
| Deployment | `dpl_DLBWtxoQy6VTztVUfx74Nd2NSZC3` — `READY` |
| Production URL | https://hobbesite.vercel.app |
| Public access | HTTP 200, no redirect, no authentication wall |
| Response size | 95,796 bytes |
| Page title | Hobbes — Run Conversational Product Demos, 24/7 |
| Git integration | `iamrohitv/Website_14112026`, production branch `main` |

The first production deployment was uploaded with `vercel --prod`. The project is now linked to GitHub, so later pushes to `main` build and deploy automatically. After the project was renamed to `hobbesite`, both `hobbesite.vercel.app` and the original `website14112026.vercel.app` returned HTTP 200.

## Desktop section geometry

Captured with reduced motion at 1440 × 900. Reference page height is 6919 px.

| Section | Top (px) | Height (px) |
| --- | ---: | ---: |
| Hero | 0 | 994 |
| Statement | 994 | 472 |
| How It Works | 1466 | 753 |
| Testimonials | 2219 | 589 |
| Outcomes | 2808 | 577 |
| Getting Started | 3385 | 1026 |
| Use Cases | 4411 | 445 |
| Comparison | 4856 | 593 |
| FAQ | 5448 | 513 |
| Contact CTA | 5961 | 306 |
| Footer | 6268 | 651 |
| **Page** | **0** | **6919** |

Light band starts at 3381 and ends at 5448; FAQ dark band ends at 5961.

### Key inner measurements

- Container: 1068 px wide at x = 186.
- How It Works preview card: x 580–1253, y 1668–2100; inner app top ~1713 (reference card y 1664–2098, app top ~1708).
- CTA primary button: 95 × 30 at x 906, y ~6141; “Talk to Sales” ink x 1046–1103.
- FAQ section min-height 513 px.
- Footer wordmark ink ~6314–6339 (logo), wordmark top ~6573, copyright ~6886–6894.

## Responsive checks

| Viewport | Page height | Result |
| --- | ---: | --- |
| 390 × 844 | 8399 px | No horizontal overflow; mobile menu opens/closes; footer wordmark fits (x 17–372) |
| 768 × 1024 | 7855 px | Single-column transitions work; footer wordmark fits (x 55–714) |
| 1440 × 900 | 6919 px | Matches desktop section geometry |

Mobile footer uses a `left: 0` wordmark at 21vw (≤480 px) and 20vw (≤800 px); desktop keeps the scaled 237 px treatment.

## Readability pass (2026-11-15)

Owner feedback was that small and body text read too small. Every small/body/UI `font-size` declaration was raised by **3 px** in a single pass. Display headings (`.display`, `.h2`, `.h3`), brand marks, the footer wordmark, and product-mockup micro-text were deliberately left untouched so the hierarchy and the mock-app layout stay intact.

Current geometry at 1440 × 900. The reference geometry above is still the design target; this table is what the site renders after the readability pass.

| Section | Top (px) | Height (px) |
| --- | ---: | ---: |
| Hero | 0 | 994 |
| Statement | 994 | 472 |
| How It Works | 1466 | 753 |
| Testimonials | 2219 | 603 |
| Outcomes | 2821 | 586 |
| Getting Started | 3408 | 1056 |
| Use Cases | 4464 | 445 |
| Comparison | 4908 | 593 |
| FAQ | 5501 | 577 |
| Contact CTA | 6078 | 306 |
| Footer | 6384 | 659 |
| **Page** | **0** | **7044** |

| Viewport | Page height |
| --- | ---: |
| 390 × 844 | 8801 px |
| 768 × 1024 | 8136 px |
| 1024 × 900 | 6914 px |
| 1440 × 900 | 7044 px |

- `npm run build` passes.
- Interaction suite **8/8** when run against `next start` (production build).
- No clipped copy and no horizontal overflow at any of the four widths; sections only grow by the extra line height the larger text needs.

## Interaction regression

`node scripts/interact.mjs` — **8/8 checks passed**:

1. Mobile menu starts closed
2. Mobile menu opens, exposes `aria-expanded="true"`, locks body scroll
3. Escape closes the menu and restores scroll
4. Menu link closes the menu and updates the hash
5. FAQ follow-up pill swaps the question and answer
6. Getting Started tab click updates the selected panel
7. Getting Started ArrowRight moves selection and focus
8. No runtime exceptions during the suite

## Accessibility checks

- Semantic section landmarks with `aria-labelledby`.
- Tabs expose `role`, `aria-selected`, `aria-controls`, roving `tabIndex`.
- Getting Started tablist supports ArrowLeft/ArrowRight/Home/End and moves focus with selection.
- FAQ answer is announced via `aria-live="polite"`.
- Mobile menu trigger exposes `aria-expanded` / `aria-controls`; Escape closes it.
- Focus-visible outlines exist for links, buttons, cards, and pills.
- Decorative imagery uses empty alt text or `aria-hidden`.
- `prefers-reduced-motion` disables reveals, blur transitions, and smooth scroll.

### Accessibility gaps

- The How It Works step list uses `role="tab"` and roving `tabIndex` but does not implement arrow-key navigation; Enter/Space and click work.
- No automated axe/Lighthouse audit has been run.
- No screen-reader pass has been performed on real hardware.

## Visual verification

- Compared full-page and per-section crops against the local reference at 1440, 390, and 768.
- Verified hero, statement, how-it-works, testimonials, outcomes, onboarding, use-cases, comparison, FAQ, CTA, and footer alignment.
- Confirmed the final inner app panel inset change did not alter page height (6919).
- Checked mobile menu screenshot and dropdown readability.
- Rebuilt after the final navigation anchor fix; build still passes.

## Known deviations

1. The reference's product preview is blurred/low resolution; our app panel approximates the layout within a few pixels but is not a copy of the original product UI.
2. The How It Works card sits 4 px lower than the reference (1668 vs 1664) with a matching internal top inset; the card bottom is within 2 px.
3. Footer text is within ~1–2 px of the reference.
4. The live `hihobbes.com` has been redesigned and is not a valid comparison target.
5. Navigation labels “Platform” and “Solutions” are preserved from the reference; they map to existing one-page anchors (`#platform`, `#solutions`) rather than separate routes.

## Reproduce

```bash
npm run dev
node scripts/interact.mjs
node scripts/shot.mjs http://localhost:3000 full.png 1440 900
npm run build
```

Reference crops and `shots/` are local-only and git-ignored.
