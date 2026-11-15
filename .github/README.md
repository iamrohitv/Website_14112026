# Hobbes Landing Page

A high-fidelity, single-page recreation of the Hobbes product-demo landing page, built with Next.js 16, TypeScript, and CSS Modules.

> This is a design recreation for demonstration and handoff purposes. It is not affiliated with Hobbes. The Hobbes name, logo, and brand assets belong to their respective owners.

## Status

| Check | Result |
| --- | --- |
| Production build | Passing (`npm run build`) |
| Desktop reference | 1440 × 6919 px |
| Rendered page | 1440 × 7044 px (reference plus a +3 px readability pass on body/UI text) |
| Responsive checks | 390 px, 768 px, 1440 px |
| Interaction regression | 8 / 8 checks passing |
| Runtime exceptions | None observed |
| Repository | `main` branch, pushed to GitHub, tracking `origin/main` |
| Live site | https://hobbesite.vercel.app |
| Vercel project | `iamrohitv/hobbesite` |
| Git integration | `main` auto-deploys to production |

## Stack

- **Framework:** Next.js 16.4.6 (App Router, Turbopack builds)
- **Language:** TypeScript 5.9
- **UI:** React 19.3, hand-written CSS Modules
- **Fonts:** self-hosted SF Pro Display (400 / 500–600) and Geist for testimonial quotes
- **Rendering:** fully static prerender; no external APIs or runtime data fetching
- **Imagery:** local hero, mountain, FAQ background, and avatar assets under `public/`

## Quick start

Requires Node.js 20.9+ (Node 22 LTS recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build + type check
npm run start   # serve the production build
```

## Project structure

```text
app/
  layout.tsx            Root layout, metadata, global scroll reveals
  page.tsx              Section composition (the single landing page)
  globals.css           Tokens, resets, shared type/button styles, motion
components/
  Navbar.tsx            Fixed navigation + accessible mobile menu
  ScrollReveal.tsx      IntersectionObserver reveal controller
  sections/             One component + CSS module per page section
  ui/                   Badge, Button, Icons, Logo primitives
lib/
  content.ts            Navigation, steps, testimonials, outcomes, FAQs, etc.
public/
  avatars/              Testimonial portraits
  fonts/                Self-hosted WOFF2 files
  images/               Hero, mountain, FAQ background, logo
scripts/
  shot.mjs              Full-page screenshot + section geometry via CDP
  probe.mjs             DOM rectangle/style probe
  interact.mjs          Interaction regression suite (8 checks)
  compare.py            Reference/render crop comparison helpers
.github/
  README.md             This file
  docs/                 Architecture, design, development, QA, work log, handoff
```

## Page sections

| # | Section | Anchor | Desktop height |
| --- | --- | --- | --- |
| 1 | Hero + customer logo strip | — | 994 px |
| 2 | Statement | — | 472 px |
| 3 | How It Works | `#how-it-works`, `#platform` | 753 px |
| 4 | Testimonials | — | 603 px |
| 5 | Outcomes | `#outcomes` | 586 px |
| 6 | Getting Started | `#getting-started` | 1056 px |
| 7 | Use Cases | `#use-cases`, `#solutions` | 445 px |
| 8 | Comparison | `#comparison` | 593 px |
| 9 | FAQ | `#faq` | 577 px |
| 10 | Contact CTA | `#contact` | 306 px |
| 11 | Footer | — | 659 px |

Total desktop page height: **7044 px** (6919 px reference plus the +3 px readability pass).

## Documentation

All project documentation lives inside `.github` by request.

- [Architecture](docs/ARCHITECTURE.md) — rendering model, component map, state ownership, accessibility
- [Design](docs/DESIGN.md) — reference scale, palette, typography, geometry, responsive rules
- [Development](docs/DEVELOPMENT.md) — setup, commands, QA workflow, troubleshooting
- [QA](docs/QA.md) — latest verification results and known deviations
- [Work log](docs/WORKLOG.md) — chronological record of changes, decisions, and verification
- [Handoff](docs/HANDOFF.md) — read-first brief for a new agent or model

## Repository conventions

- Keep the root clean: the project README lives only at `.github/README.md`; other project docs live in `.github/docs/`.
- `AGENTS.md` at the repo root is generated and re-added by `next dev`. Leave it in place; it is framework configuration, not project documentation.
- `shots/` and `.ref/` are local visual-QA artifacts and are intentionally git-ignored.
- Use conventional commit messages. Do not push without explicit approval from the repository owner.
- After meaningful changes, append an entry to [WORKLOG.md](docs/WORKLOG.md) and refresh [HANDOFF.md](docs/HANDOFF.md) if the next agent needs different context.

## Remote

```text
origin  https://github.com/iamrohitv/Website_14112026.git
```

The `main` branch is pushed to GitHub and tracks `origin/main`. Future changes should only be pushed when the repository owner asks.

## Deployment

Hosted on Vercel. The project is linked to the GitHub repository through the Vercel GitHub App, so every push to `main` triggers a production deployment.

| Item | Value |
| --- | --- |
| Production URL | https://hobbesite.vercel.app |
| Deployment URL | https://hobbesite-r819xsdju-iamrohitv.vercel.app |
| Vercel project | `iamrohitv/hobbesite` |
| Framework preset | Next.js |
| Production branch | `main` |
| Deployment protection | Public — no authentication wall |

The previous `website14112026.vercel.app` domain remains attached to the project and serves the same production deployment.

Manual production deploy (from the project root):

```bash
vercel --prod
```

Because pushes deploy automatically, treat every push to `main` as a production release.
