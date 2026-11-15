# Architecture

## Overview

This project is a static, single-page marketing site. `app/page.tsx` composes eleven section components; almost all copy and data comes from `lib/content.ts`. There is no CMS, API route, database, or client-side router. `next build` prerenders the page to static HTML, CSS, and JS.

## Rendering model

| Type | Components | Why |
| --- | --- | --- |
| Server | `Hero`, `Testimonials`, `Outcomes`, `UseCases`, `Comparison`, `ContactCTA`, `Footer`, all `ui/*` primitives | Static markup and data |
| Client | `Navbar`, `ScrollReveal`, `Statement`, `HowItWorks`, `GettingStarted`, `FAQ` | Scroll state, tabs, accordions, mobile menu |

`app/layout.tsx` is a server component that imports `globals.css`, sets metadata, and mounts `ScrollReveal` once for the whole document.

## Component map

```text
Home (app/page.tsx)
├── Navbar                 fixed header, desktop links, mobile dropdown
├── main
│   ├── Hero               headline, CTAs, customer logo strip
│   ├── Statement          scroll-linked line reveal
│   ├── HowItWorks         step tabs + live summary card preview
│   ├── Testimonials       masked horizontal testimonial rail
│   ├── Outcomes           three outcome cards + stat
│   ├── GettingStarted     four onboarding tabs + product panel
│   ├── UseCases           three solution cards
│   ├── Comparison         feature comparison table
│   ├── FAQ                active question + answer + follow-up pills
│   └── ContactCTA         closing CTA, demo + sales actions
└── Footer                 brand, link columns, socials, giant wordmark
```

Each section owns a same-named CSS Module. Shared classes (`.container`, `.h2`, `.btn`, `.badge`, reveal states) live in `app/globals.css`.

## Content model

`lib/content.ts` is the single source of truth for:

- `navLinks` and `heroLogos`
- `statementLines`
- `howItWorksSteps` (title, description, summary, rows)
- `testimonials` (quote, name, role, company, avatar)
- `outcomes`
- `gettingStartedTabs` and `simulationRows`
- `useCases`
- comparison columns/rows
- `faqs`

The two working tab sections keep a local `activeIndex` and derive the active item from the same arrays. Editing copy should not require touching JSX.

## Styling

- CSS Modules scope every section; there is no utility framework.
- Design tokens are CSS custom properties in `app/globals.css` (`--bg`, `--ink`, `--blue`, `--container`, `--ease-out`, etc.).
- Layout uses a shared `.container` with `width: min(calc(100% - 2 * --pad), 1068px)`.
- Fluid sizing is expressed with `clamp()` rather than many breakpoints; each module adds breakpoints only where layout changes structure.
- The light band (`Getting Started` through `Comparison`) uses `--light-bg`, `--light-ink`, and light-card tokens.
- Motion is centralized where possible: `[data-reveal]` elements are observed by `ScrollReveal`; per-section CSS supplies the transition. `prefers-reduced-motion` disables reveals and the statement scroll effect.

## State and interaction ownership

| Component | State | Behavior |
| --- | --- | --- |
| `Navbar` | `scrolled`, `menuOpen` | Background appears after 24 px of scroll; menu locks body scroll, closes on Escape or link click |
| `ScrollReveal` | none | Observes `[data-reveal]`, adds `.is-revealed`, unobserves after firing |
| `Statement` | none (refs + rAF) | Maps scroll progress to per-line opacity/blur; respects reduced motion |
| `HowItWorks` | `activeIndex` (default 3) | Clicking a step updates the detail copy and preview card; tabs use `role="tab"` |
| `GettingStarted` | `activeIndex` (default 1) | Click and Arrow Left/Right/Home/End update tab and panel; focus follows selection |
| `FAQ` | `activeIndex` (default 0) | Active question stays large; selecting a follow-up pill swaps the answer with an `aria-live` region |

## Accessibility

- Every section is a `<section>` with `aria-labelledby` pointing at its heading (or `aria-label` for the statement).
- Navigation is a `<nav>` with `aria-label="Primary"`; the mobile trigger exposes `aria-expanded` and `aria-controls`.
- Tabs use `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, and roving `tabIndex`; the Getting Started tablist also supports arrow/Home/End keys.
- FAQ answers are announced through a polite live region; the answer panel is tied to the active question.
- All decorative art (mountains, glows, quotes, dots, arrows) is `aria-hidden` or an empty alt.
- Focus-visible styles are defined for nav links, buttons, cards, and pills.
- Reduced motion is honored by `ScrollReveal`, `Statement`, and CSS media queries.
- Images are local and sized by layout; avatars use `width`/`height` to avoid layout shift.

## Build and delivery

```text
next build
├── compile TypeScript
├── bundle CSS Modules + client components
├── prerender `/` and `/_not-found`
└── emit static output
```

The app is suitable for static hosting (Vercel, Netlify, S3/CloudFront, etc.). No environment variables are required.

## Notable implementation details

- The hero background is a local WebP with `object-position: center 38%`; the hero does not scale on load.
- The testimonial rail uses a masked overflow viewport, fixed-width cards, and a negative rail offset to match the reference crop.
- The footer wordmark uses a wide `scaleX` transform on desktop and `vw`-based sizes on mobile so it always fits.
- `HowItWorks` preview geometry is percentage-inset inside an aspect-ratio card, keeping the app panel proportional across breakpoints.
