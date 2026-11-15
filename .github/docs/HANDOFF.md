# Agent / Model Handoff

**Read this first when switching tools, agents, or models.** The repository is intentionally self-describing so work can continue without the previous chat history.

## Current status

- The Hobbes landing page recreation is **complete**.
- Production build passes; the page is statically prerendered.
- Desktop reference matched at **1440 × 6919**, then rendered at **1440 × 7044** after a deliberate **+3 px readability pass** on small and body text.
- Display headings, brand marks, the footer wordmark, and mockup micro-text keep their original sizes.
- Responsive checks completed at **390**, **768**, **1024**, and **1440**.
- Interaction suite: **8/8** passing. Run it against `next start`; the dev server can hot-reload mid-run and reset component state, which shows up as false failures.
- Local Git repository on `main` with a clean thematic commit history.
- `origin` points at `https://github.com/iamrohitv/Website_14112026.git`.
- `main` is pushed and tracks `origin/main`.
- **Live at https://hobbesite.vercel.app** — public, HTTP 200, no auth wall.
- Vercel project `iamrohitv/hobbesite` is linked to the GitHub repo; pushes to `main` deploy to production automatically.
- The old `website14112026.vercel.app` domain remains attached and serves the same site.
- GitHub CLI and Vercel CLI are authenticated as `iamrohitv` on this machine (credentials are stored outside the repo).

## Read order

1. `.github/README.md` — project overview and commands
2. `.github/docs/ARCHITECTURE.md` — how the code is organized
3. `.github/docs/DESIGN.md` — visual system and reference measurements
4. `.github/docs/QA.md` — what was verified and what is approximate
5. `.github/docs/WORKLOG.md` — chronological actions and decisions
6. This file — current state, guardrails, and next steps

## Where things live

| Concern | Location |
| --- | --- |
| Page composition | `app/page.tsx` |
| Global tokens, type, buttons, reveals | `app/globals.css` |
| Copy/data | `lib/content.ts` |
| Section markup | `components/sections/*.tsx` |
| Section styling | `components/sections/*.module.css` |
| Navbar | `components/Navbar.tsx` |
| Shared UI | `components/ui/` |
| Visual QA tools | `scripts/` |
| Documentation | `.github/` |

## Resume checklist

```bash
git status
git log --oneline -12
npm install          # only if node_modules is missing
npm run dev
node scripts/interact.mjs
node scripts/shot.mjs http://localhost:3000 full.png 1440 900
npm run build
```

Expected: clean worktree apart from ignored artifacts; interaction suite `8/8`; page height `1440 × 7044` (`6919` is the pre-readability-pass reference); build passes.

## Repository rules

- **Do not push without an explicit request.** The initial history has been published, but future pushes still require the owner's approval.
- **Do not rewrite history** unless the owner asks. The commit sequence is intentional.
- **Do not add a root README.** The project README lives only at `.github/README.md`.
- **Keep project docs in `.github/docs/`.** This includes any new `.md` files you create.
- **Leave root `AGENTS.md` alone.** `next dev` regenerates it; it is framework config, not documentation.
- **Do not force-add** `shots/`, `.ref/`, `.next/`, `node_modules/`, or `next-env.d.ts`.
- **Do not use the current `hihobbes.com`** as a reference; it has been redesigned and does not match the screenshot.
- Use conventional commits and keep them thematic. Update `WORKLOG.md` after meaningful work.

## What is done

- Full 11-section page, desktop geometry, typography, imagery, and copy.
- Mobile menu, statement scroll reveal, How It Works switching, Getting Started tabs (click + keyboard), FAQ switching, section reveals.
- Responsive footer wordmark, layout transitions at all major breakpoints.
- Reduced-motion behavior and focus-visible states.
- Local QA tooling and final clean build.
- Documentation and Git history.
- Production deployment on Vercel, linked to the GitHub repository for automatic deploys.

## Known gaps / optional next work

1. **How It Works tablist keyboard navigation** — tabs use `role="tab"` and roving `tabIndex`, but Arrow/Home/End keys are not wired up. Click/Enter/Space work. Fix in `components/sections/HowItWorks.tsx` if accessibility completeness is required.
2. **Accessibility audit** — no automated axe or Lighthouse run, and no real screen-reader pass.
3. **Deployment** — live on Vercel and linked to GitHub. Manual deploys: `vercel --prod`; inspect with `vercel project inspect hobbesite`.
4. **Preview fidelity** — the product app panel is an approximation of blurred reference art. Do not chase product-UI details that do not exist in the source screenshot.
5. **Sub-pixel polish** — How It Works card is 4 px lower than reference; footer text within 1–2 px. These are documented, not blockers.

## Known pitfalls

- **Live reference drift:** `hihobbes.com` now uses Framer and “Talk to Hobbes”. Ignore it.
- **Reduced motion in probes:** `[data-reveal]` elements below the fold carry a 22 px `translateY` when reduced motion is not active. Screenshots use reduced motion; raw DOM probes may not.
- **PowerShell encoding:** redirecting probe output with `>` produces UTF-16. Use `Out-File -Encoding utf8` or parse as UTF-16.
- **Chrome path:** QA scripts hardcode `C:\Program Files\Google\Chrome\Application\chrome.exe`.
- **QA ports:** `shot.mjs`/`probe.mjs` use 9334; `interact.mjs` uses 9335.
- **Local-only reference assets:** `scripts/compare.py` needs `.ref/` and `shots/ref1440.png`, which are not committed.
- **Windows line endings:** Git may report LF → CRLF warnings when staging; this is expected on this machine.
- **Pushes deploy to production:** Vercel is linked to `main`. A push is no longer just a history update — it publishes the site. Get explicit approval first.
- **Vercel GitHub app access:** The app is restricted to selected repositories. If a new repo will not link, grant access at https://github.com/settings/installations/160100130.
- **Never run `vercel link --yes` against a stale link:** it can create a new project instead of relinking. Use `vercel link --yes --project hobbesite`.
- **Vercel project name:** the project is `hobbesite`. The original `website_14112026` project was an accidental empty duplicate and has been deleted.
- **`.env.local`:** `vercel link` writes `.env.local` with a VERCEL_OIDC_TOKEN. It is git-ignored; do not commit it.

## Working agreement for the next agent/model

1. Check `git status` and `git log --oneline` before changing anything.
2. Read the relevant doc above; do not rely on this conversation.
3. Make the smallest coherent change; preserve the existing visual language and section structure.
4. Run `node scripts/interact.mjs` after interaction changes and `npm run build` before committing.
5. Append an entry to `.github/docs/WORKLOG.md` describing the action, decision, and verification.
6. Update this handoff if the status, next steps, or guardrails change.
7. Commit with a conventional message; do not push. Pushing `main` now triggers a production deployment on Vercel, so push only with explicit owner approval.

## Owner preferences captured so far

- Recreate the reference exactly, with readable, well-organized code.
- Use Next.js.
- README only in `.github`; other Markdown docs under `.github/docs/`.
- A running Markdown log of agent actions, because the owner switches agents and models.
- Conventional, meaningful commits — not one giant commit and not hundreds of tiny ones.
- Local commits only; no push unless explicitly requested.
