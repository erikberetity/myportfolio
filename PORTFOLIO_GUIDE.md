# Portfolio guide

This repository contains **two websites** that share one codebase:

| Mode | What it is | When it is used |
|---|---|---|
| `original` | The IT-engineer portfolio (black, Tailwind, framer-motion) — preserved exactly as it was | Default. Used whenever `PORTFOLIO_MODE` is missing or invalid |
| `freelance` | The freelance web-development site (Б. monogram, cream editorial design) | When `PORTFOLIO_MODE=freelance` |

Only the active mode is built. The other mode's code, CSS, fonts and images are not included in the output.

---

## 1. Architecture

```
public/index.html            Shared HTML shell; the <head> is injected per mode
public/fl/                   Freelance favicons + social share image (og.jpg)
scripts/portfolio-mode.js    Reads PORTFOLIO_MODE, runs react-scripts, writes robots/sitemap for freelance
scripts/optimize-images.js   Turns originals in assets-source/ into AVIF + WebP (npm run images)
scripts/cutout-portrait.js   Removes the white background from the hero portrait (npm run cutout)
assets-source/               Original, full-size images (portrait, project screenshots) — not shipped
src/index.tsx                Picks the mode at build time
src/modes/original/          The original site, unchanged (own CSS, Tailwind, custom cursor, head.html)
src/modes/freelance/
  index.tsx                  Entry: fonts (Geologica, Instrument Serif, Geist Mono) + global CSS
  App.tsx                    Page composition
  head.html                  Title, meta, Open Graph, JSON-LD structured data
  freelance.css              Design tokens (colours, type scale), helpers, reveal animations
  data/site.ts               ← your name, email, availability, social links
  data/projects.ts           ← Selected Work
  data/content.ts            ← About, What I do, approach and contact copy; About photos
  components/                Nav, Hero, Work, Sections (About / What I do), Closing (contact + footer)
  assets/img/                Generated, optimised images
vercel.json                  Pins Vercel's build command to `npm run build`
```

How the switch works: Create React App only exposes `REACT_APP_*` variables, so
`scripts/portfolio-mode.js` translates `PORTFOLIO_MODE` into `REACT_APP_PORTFOLIO_MODE` and
injects the mode's `head.html`. In `src/index.tsx` the mode check is an inline constant, so
webpack removes the inactive branch entirely.

Isolation: each mode imports its own global CSS. Tailwind only scans `src/modes/original/`,
so the original's CSS output is byte-identical to the pre-redesign production build
(`main.cebc655d.css`).

## 2. Local development

```bash
npm install
npm start                               # original mode (default)
PORTFOLIO_MODE=freelance npm start      # freelance mode
npm run build                           # production build (original)
PORTFOLIO_MODE=freelance npm run build  # production build (freelance)
```

In development (`npm start`), projects with `status: 'draft'` are shown with a "Draft" label.
Production builds never include drafts.

## 3. Switching modes on Vercel

1. Vercel → your project → **Settings → Environment Variables**.
2. Add `PORTFOLIO_MODE` with value `freelance` (or `original`).
   Choose the environment: **Production**, **Preview**, or both.
3. **Deployments** → latest deployment → **⋯ → Redeploy**. Environment variables only apply to new builds.

Tip: set `PORTFOLIO_MODE=freelance` for **Preview** only. Branch previews then show the freelance
site while production keeps showing the original until you change the Production value.

To switch back, change the value to `original` (or delete the variable) and redeploy.

## 4. Restoring the original portfolio from Git

The pre-redesign site is preserved in three places:

| Reference | Points to |
|---|---|
| Tag `portfolio-original-v1` | Commit `d9ff0dd` — identical to production on 18 Dec 2026 |
| Branch `portfolio-original` | Same commit |
| Vercel | Every earlier deployment can be promoted again (Deployments → ⋯ → **Promote to Production** / **Instant Rollback**) |

Fastest restore (no code change): set `PORTFOLIO_MODE=original` and redeploy.

Full code restore:

```bash
git checkout main
git reset --hard portfolio-original-v1   # only if you really want to discard later commits
git push --force-with-lease origin main  # careful: rewrites main on GitHub
```

Safer alternative that keeps history: `git revert` the redesign commits, or create a branch from the
tag (`git switch -c restore portfolio-original-v1`) and merge it.

## 5. Adding a project

1. Put full-size screenshots in `assets-source/projects/<project>/`
   (desktop 1440×900, mobile 390×844, and optionally the old site for before/after).
2. Add entries for them in `scripts/optimize-images.js`, then run `npm run images`.
3. In `src/modes/freelance/data/projects.ts`, import the generated files and add an object to `projects`.
   Every field is typed; `before`, `mobile`, `url`, `location` and `caseStudy` are optional.
4. Use `status: 'draft'` while you work on it, and `'published'` once the client has approved it.

Only publish work the client has agreed to show. Don't add testimonials or results you can't back up.

If no project is published, the Work section and its nav link are hidden automatically, and the hero's
"See the work" link becomes "About me".

## 6. Updating personal information

Everything lives in `src/modes/freelance/data/site.ts`:

- **Email:** change `email`. When `hello@beretityerik.com` works, set it here.
  Nothing else needs to change.
- **Availability:** `availability.show` (true/false) and `availability.text`.
- **Social links:** edit `socials`; an empty URL hides that link. Also update the `sameAs` list in
  `src/modes/freelance/head.html` so search engines see the same profiles.
- **About, What I do, contact copy:** `src/modes/freelance/data/content.ts`.
- **About photos:** add real photos (travel, tennis, climbing, everyday life) to `assets-source/`,
  run them through `npm run images`, and list them in `aboutPhotos` in `content.ts`. The fanned photo
  collection appears automatically once the list has items. No stock or AI images.
- **Hero portrait:** replace `assets-source/portrait/erik-portrait-original.jpg` (white background works
  best), then run `npm run cutout && npm run images`.
- **Page title, description, share image:** `src/modes/freelance/head.html` and `public/fl/og.jpg`
  (1200×630; the favicons in `public/fl/` use the same Б. in Geologica).

## 7. Deployment

Vercel builds with `npm run build` (pinned in `vercel.json`) and serves `build/`.

- Pushing a branch other than `main` creates a **Preview** deployment with its own URL.
- Pushing or merging to `main` updates **production**.
- The mode for each environment comes from `PORTFOLIO_MODE` (see section 3).

Recommended go-live order:
1. Push `freelance-redesign`, set `PORTFOLIO_MODE=freelance` for Preview, and review the preview URL.
2. Merge into `main`. Production still shows the original, because its mode is unset (= original).
3. When ready, set `PORTFOLIO_MODE=freelance` for Production and redeploy.

## 8. Backup & rollback checklist

- Before big changes: `git tag <name>` and `git push origin <name>`.
- Roll back the live site instantly: Vercel → Deployments → pick a good deployment → **Instant Rollback**.
- Roll back the design only: set `PORTFOLIO_MODE=original` and redeploy.
- Baseline screenshots of the original site are in `docs/baseline-screenshots/`.

## 9. Future: private client previews (`/preview/<client>`) — recommendation

Not implemented yet. Recommended approach:

- **Real access control with Vercel Routing Middleware** (`middleware.ts` at the project root, which
  works for non-Next.js projects): every request to `/preview/*` must pass HTTP Basic Auth, or carry a
  signed cookie set by a small password page, with one password per client stored in a Vercel
  environment variable (for example `PREVIEW_ACME=…`). A secret URL or `noindex` on its own is
  not protection.
- **No indexing:** the middleware adds `X-Robots-Tag: noindex, nofollow` to every preview response,
  and `robots.txt` disallows `/preview/`.
- **Expiry:** a small `previews.json` (`slug`, `expires`, `label`) that the middleware checks. Expired
  previews return 410 Gone.
- **Honest labelling:** every preview shows a fixed banner ("Independent concept by Erik Beretity —
  not affiliated with <client>"). Booking and payment buttons are disabled or link back to the banner.
- **Adding/removing:** add a folder plus an entry in `previews.json` and a password variable; delete
  them to remove the preview.
- **Simplest alternative:** host each preview as its own Vercel project and enable Vercel
  Password Protection (paid plans), or Vercel Authentication for the people you invite.
