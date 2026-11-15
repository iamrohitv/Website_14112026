# Work Log

This is the running record of what was built, why, and how it was verified. Append a new entry after meaningful work so the next agent or model can continue without re-discovering context.

## Log format

```md
## YYYY-MM-DD — Agent/model — Short title

**Goal:**

**Changed:**

- ...

**Decisions / why:**

- ...

**Verified:**

- ...

**Left off / next:**

- ...
```

---

## 2026-11-14 — OpenCode agent — Reference analysis and full-page build

**Goal:** Recreate the supplied Hobbes landing-page screenshot as a readable, exact Next.js site.

**Changed:**

- Measured the reference image (333 × 1600) and established the CSS scale: ×4.324 → 1440 × 6919 page, 1068 px container, x = 186 left edge.
- Scaffolded Next.js 16.4.6 with the App Router, TypeScript, and CSS Modules.
- Added self-hosted SF Pro Display (400 / 500–600) and Geist for testimonial quotes.
- Built all eleven sections: Navbar, Hero + logo strip, Statement, How It Works, Testimonials, Outcomes, Getting Started, Use Cases, Comparison, FAQ, Contact CTA, Footer.
- Centralized nav, steps, testimonials, outcomes, use cases, comparison rows, and FAQs in `lib/content.ts`.
- Implemented interactive states: mobile menu, statement scroll reveal, How It Works step switching, Getting Started tabs (mouse + arrow keys), FAQ pill switching, and section reveals.
- Added reduced-motion handling, focus-visible styles, live regions, and accessible tab semantics.

**Decisions / why:**

- CSS Modules instead of Tailwind so each section has one readable, co-located stylesheet.
- SF Pro Display chosen to match the reference; Geist reserved for quotes because it reproduces the reference line breaks.
- The reference was treated as the source of truth, not the live site (which was later found to have changed).
- Section heights were tuned against measured pixels rather than eyeballed.

**Verified:**

- Desktop page height reached 6919 px with section boundaries matching the reference.
- Mobile (390) and tablet (768) captures reviewed; footer wordmark constrained to fit.
- Interaction suite introduced and passing.
- Production build passing.

**Left off / next:**

- Final pixel polish on CTA, footer, How It Works inner panel, and Use Cases.

---

## 2026-11-15 — OpenCode agent (DeepSeek V4.1 Flash Free) — Final pixel polish

**Goal:** Close the remaining visual gaps and validate the finished page.

**Changed:**

- CTA right column: copy set to 11 px / 1.55, max-width 320 px; actions gap 40 px; primary button 30 px tall with 19 px padding; right column bottom offset 5 px.
- How It Works: body grid changed to `0.87fr / 1.6fr` with a 24–28 px gap; inner app inset changed from `13% 7.5% 9%` to `10% 7.5% 9%` so the app top edge matches the reference (~44 px below the card top).
- Footer wordmark: desktop `scaleX(1.364)`, `left: -18px`; mobile/tablet `left: 0` with 20vw (≤800) and 21vw (≤480) sizes.
- Comparison table widths, FAQ spacing, use-case cards, and CTA metrics re-checked against local reference crops.
- Removed unused assets (`mountains.png`, `mountains-dark.png`, Inter fonts, type-test page) and stale one-off analysis scripts.

**Decisions / why:**

- The reference is blurred in the product preview; matching its outer bounds and internal inset was more valuable than inventing detail.
- Kept the reference CTA sizes and spacing even where the live site differs.
- Any dead navigation anchors were fixed by mapping “Solutions” to the existing use-cases section, preserving visual labels.

**Verified:**

- Desktop: 1440 × 6919; section geometry unchanged after the inner-panel change.
- Mobile: 390 × 8399; tablet: 768 × 7855; no horizontal overflow.
- `node scripts/interact.mjs`: 8/8 checks passing, no runtime exceptions.
- `npm run build`: compiled, type-checked, static-prerendered successfully.

**Left off / next:**

- Repository setup, documentation, and local commits (no push).

---

## 2026-11-15 — OpenCode agent (DeepSeek V4.1 Flash Free) — Repository and docs setup

**Goal:** Turn the working directory into the owner’s Git repository with documentation in the requested layout.

**Changed:**

- Initialized a local Git repository on `main`.
- Added `origin` → `https://github.com/iamrohitv/Website_14112026.git`.
- Added `.gitignore` for dependencies, Next.js output, local QA artifacts (`shots/`, `.ref/`), environment files, logs, and generated types.
- Removed remaining one-off analysis scripts; kept the reusable QA tools (`shot.mjs`, `probe.mjs`, `interact.mjs`, `compare.py`).
- Created `.github/README.md` and the `.github/docs/` documentation set.
- Created this work log and a handoff brief for agent/model switches.
- Committed the work as a sequence of thematic conventional commits (below).

**Decisions / why:**

- README lives only at `.github/README.md`; other project docs live under `.github/docs/`, per the repository owner’s request.
- Root `AGENTS.md` stays because `next dev` regenerates it; moving it would create a recurring untracked file.
- `.ref/` and `shots/` are excluded because together they are >100 MB of reproducible/local QA material.
- Commits are grouped by feature area, not per file, to keep history readable.

**Commit sequence:**

| Hash | Subject |
| --- | --- |
| `9c3054a` | `chore: scaffold Next.js 16 landing page foundation` |
| `605b8d9` | `feat(ui): add design primitives and centralized content model` |
| `9208e50` | `feat(nav): add responsive navigation with mobile menu` |
| `982d632` | `feat(hero): add hero, calls to action, and customer logo strip` |
| `8a24f1b` | `feat(sections): add statement and interactive how-it-works` |
| `33b2be0` | `feat(sections): add testimonials and outcome cards` |
| `dae08fd` | `feat(sections): add onboarding tabs, use cases, and comparison table` |
| `3b204bf` | `feat(sections): add FAQ, contact CTA, and footer` |
| `8b10ec0` | `feat(app): assemble landing page and add visual QA tooling` |
| `058c028` | `fix(nav): resolve solutions anchor to use cases section` |

The documentation commit containing this file is the final commit in the local history.

**Verified:**

- `npm run build` passed after the navigation anchor fix.
- `git status` clean after the code commits (ignored artifacts excluded).
- `origin` configured; nothing pushed.

**Left off / next:**

- Optional: run a screen-reader/Lighthouse pass, add arrow-key support to the How It Works tablist, or deploy to a static host.
- Do not push until the repository owner asks.

---

## Template for the next entry

```md
## YYYY-MM-DD — Agent/model — Short title

**Goal:**

**Changed:**

- ...

**Decisions / why:**

- ...

**Verified:**

- ...

**Left off / next:**

- ...
```
