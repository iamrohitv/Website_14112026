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
| `7b9e5d5` | `chore: scaffold Next.js 16 landing page foundation` |
| `35aa03a` | `feat(ui): add design primitives and centralized content model` |
| `493fde1` | `feat(nav): add responsive navigation with mobile menu` |
| `4372494` | `feat(hero): add hero, calls to action, and customer logo strip` |
| `4a81dfb` | `feat(sections): add statement and interactive how-it-works` |
| `4f1e47f` | `feat(sections): add testimonials and outcome cards` |
| `dc9ec4a` | `feat(sections): add onboarding tabs, use cases, and comparison table` |
| `452782f` | `feat(sections): add FAQ, contact CTA, and footer` |
| `20dace0` | `feat(app): assemble landing page and add visual QA tooling` |
| `b25830d` | `fix(nav): resolve solutions anchor to use cases section` |

The documentation commits follow the feature history above.

**Verified:**

- `npm run build` passed after the navigation anchor fix.
- `git status` clean after the code commits (ignored artifacts excluded).
- `origin` configured; initial history not yet pushed at this point.

**Left off / next:**

- Optional: run a screen-reader/Lighthouse pass, add arrow-key support to the How It Works tablist, or deploy to a static host.
- Do not push until the repository owner asks.

---

## 2026-11-15 — OpenCode agent (DeepSeek V4.1 Flash Free) — GitHub author fix and push

**Goal:** Publish the local `main` branch to the owner’s GitHub repository.

**Changed:**

- First push was rejected by GitHub (`GH007`) because commits used the owner’s private Gmail address.
- Set the repository-local identity to `iamrohitv <285469976+iamrohitv@users.noreply.github.com>` and rewrote author/committer emails across all commits with a root rebase. Commit hashes changed; subjects and file contents stayed the same.
- Pushed `main` to `origin` and set upstream tracking (`origin/main`).
- Updated this log, `.github/README.md`, and `HANDOFF.md` to reflect published status.

**Decisions / why:**

- Used the ID-based GitHub noreply address rather than changing the owner’s GitHub email privacy setting.
- Scoped the identity change to this repository; global Git config was left untouched.
- Rewriting local history was safe because no commits had been accepted by the remote yet.

**Verified:**

- Push accepted: `main -> main`, upstream set.
- Every commit author and committer now uses the noreply address.
- Working tree clean; ignored QA artifacts remain untracked.

**Left off / next:**

- Repository is published. Future work should follow the normal branch/commit/review flow and only push when the owner asks.

---

## 2026-11-15 — OpenCode agent (DeepSeek V4.1 Flash Free) — Vercel deployment and CLI authentication

**Goal:** Authenticate the GitHub and Vercel CLIs, link the project, and publish a production deployment.

**Changed:**

- Installed Vercel CLI **65.16.0** globally with `npm install -g vercel`.
- Authenticated GitHub CLI **2.103.3** as `iamrohitv` through the device flow (token stored in the OS keyring).
- Authenticated Vercel CLI as `iamrohitv` through the device flow.
- Created and linked the Vercel project `iamrohitv/website_14112026` (`prj_UHrokIrt0SbPV4IcGFlFkZbuuPDp`).
- Deployed to production with `vercel --prod`:
  - Deployment: `dpl_AAiYRg2XcMtUQExVWmPFyHCPFXkx` (`READY`)
  - Deployment URL: `https://website14112026-6791soswr-iamrohitv.vercel.app`
  - Production alias: `https://website14112026.vercel.app`
- The initial automatic Git link failed because the Vercel GitHub App was restricted to selected repositories. The owner granted access to `Website_14112026`, then `vercel git connect` succeeded.
- Confirmed the project link: type `github`, org `iamrohitv`, repo `Website_14112026`, production branch `main`.
- Updated `.github/README.md`, `DEVELOPMENT.md`, `QA.md`, and `HANDOFF.md` with deployment details and the new push policy.

**Decisions / why:**

- Used the standard Vercel Git integration rather than a custom GitHub Actions deploy, so pushes to `main` deploy natively without storing a Vercel token in the repository.
- Kept all credentials outside the repo; none are written to documentation.
- `vercel link` generated `.env.local` with a `VERCEL_OIDC_TOKEN`; it stays git-ignored and is not needed for local builds.
- Documented that pushing `main` is now a production release and still requires explicit owner approval.

**Verified:**

- `gh auth status` → logged in to `github.com` as `iamrohitv`.
- `vercel whoami` → `iamrohitv`.
- `curl https://website14112026.vercel.app` → HTTP **200**, 95,796 bytes, correct page title, no redirect or authentication wall.
- Vercel API project record → `link.type: github`, `link.repo: Website_14112026`, `link.productionBranch: main`.

**Left off / next:**

- Deployment is live and the Git integration is active.
- The documentation commit for this entry is local; pushing it will trigger the first Git-based production deployment and requires owner approval.

---

## 2026-11-15 — OpenCode agent (DeepSeek V4.1 Flash Free) — Rename Vercel project to hobbesite

**Goal:** Give the deployment a cleaner production URL.

**Changed:**

- Renamed the Vercel project `website_14112026` → **`hobbesite`** with `vercel project rename`.
- Added `hobbesite.vercel.app` as a project domain through the Vercel API.
- Deployed production again: `dpl_DLBWtxoQy6VTztVUfx74Nd2NSZC3` (`READY`), deployment URL `https://hobbesite-r819xsdju-iamrohitv.vercel.app`.
- Removed an accidental empty duplicate project. Running `vercel link --yes` with the stale local project name created a second `website_14112026` project (zero deployments); it was deleted with `vercel project delete --confirm-name`.
- Relinked the working directory to `hobbesite` with `vercel link --yes --project hobbesite`.
- Updated all current deployment references in `README.md`, `DEVELOPMENT.md`, `QA.md`, and `HANDOFF.md`.

**Decisions / why:**

- Kept the original `website14112026.vercel.app` domain attached so existing links keep working; the new `hobbesite.vercel.app` is the canonical URL in docs.
- The GitHub integration survived the rename because the Vercel project ID (`prj_UHrokIrt0SbPV4IcGFlFkZbuuPDp`) did not change.

**Verified:**

- `vercel project inspect hobbesite` → project exists with the original project ID.
- Vercel API → `link.type: github`, repo `Website_14112026`, production branch `main`.
- `https://hobbesite.vercel.app` → HTTP **200**, 95,796 bytes, correct title.
- `https://website14112026.vercel.app` → HTTP **200** (old domain still aliases the same project).
- Project list contains only `hobbesite`; the duplicate is gone.

**Left off / next:**

- Docs commit is local; pushing it will trigger a production deploy and requires owner approval.

---

## 2026-11-15 — OpenCode agent — +3 px readability pass on small and body text

**Goal:** The owner found the small/body copy a little too small and asked for +3 px in total, without changing the design's feel.

**Changed:**

- Raised every small/body/UI `font-size` by 3 px across 12 stylesheets: `app/globals.css` (body 16 → 19, `.body-copy` 15 → 18, `.eyebrow-copy` 14 → 17, `.badge` 9.5 → 12.5, `.btn`/`.btn-sm` 11.5 → 14.5), `Navbar.module.css` (link 12.5 → 15.5, mobile index 10 → 13), and the eleven section modules (intro copy, comparison table, FAQ bubbles/pills, footer links, testimonials, use-case copy, hero subtitle, tab labels/descriptions).
- Left `.display`, `.h2`, `.h3`, `.logo`, the footer wordmark, and product-mockup micro-text untouched.
- `scripts/interact.mjs` now polls for `document.readyState === "complete"` and for `#mobile-menu` instead of sleeping a fixed 1800 ms before the first evaluate.

**Decisions / why:**

- Body/UI text grew; display type did not. Keeping the headings fixed preserves the reference hierarchy and prevents the hero and statement from reflowing.
- Mockup micro-text stayed at its original size because the product panel is a fixed-proportion illustration; scaling it broke the layout.
- The interaction suite was giving false failures: `next dev` recompiled and hot-reloaded mid-run, resetting menu and FAQ state. The suite now runs against a production build (`next start`), which reports 8/8.

**Verified:**

- `npm run build` passes.
- Page heights: 1440 → 7044 px, 1024 → 6914 px, 768 → 8136 px, 390 → 8801 px; no clipped copy, no horizontal overflow.
- Interaction suite 8/8 against `next start`.
- Screenshots reviewed at all four widths.

**Left off / next:**

- Readability pass is committed and pushed at the owner's request; the resulting Vercel production deploy should be confirmed.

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
