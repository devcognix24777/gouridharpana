# Gouridharpana Dance Academy website (Phase 1)

Multi-page website for **Gouridharpana Dance Academy**, Thrissur and Kodungallur, Kerala. Founder and guru: Dr. Kalamandalam Dhanusha Sanyal.

Live (GitHub Pages): https://devcognix24777.github.io/gouridharpana/

- **Stack:** Next.js (App Router, static export), React, TypeScript, Tailwind CSS v4, Framer Motion
- **Languages:** English (`/en`), Malayalam (`/ml`), Hindi (`/hi`). The root URL redirects to `/en/`.
- **Content:** JSON and Markdown files in `content/`, editable through [Pages CMS](https://app.pagescms.org) (`.pages.yml`)
- **Hosting:** static files in `out/`, served by GitHub Pages under the `/gouridharpana` base path

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000/gouridharpana/en/
```

## Build

```bash
npm run build        # next build + scripts/postbuild.mjs → static site in out/
npx serve out        # note: files are built for the /gouridharpana base path
```

To build for a different host or domain root, set `NEXT_PUBLIC_BASE_PATH` (use an empty string for a custom domain at the root) and update `SITE_ORIGIN` in `lib/site.ts`.

### Optional: real form submissions

By default the admission and contact forms do not send anything: on submit they compose a WhatsApp message to +91 98473 80754 and an email to gouridharpana@gmail.com, which the visitor sends. To post submissions (including file uploads) to a form service such as Formspree or Web3Forms, set `NEXT_PUBLIC_FORM_ENDPOINT` at build time:

- locally: `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxx npm run build`
- in GitHub Actions: Settings → Secrets and variables → Actions → **Variables** → `NEXT_PUBLIC_FORM_ENDPOINT`

If the endpoint fails, the form falls back to the WhatsApp and email hand-off.

## Deploy

GitHub Pages currently serves the **gh-pages** branch. `.github/workflows/deploy.yml` runs on every push to `main` (including Pages CMS edits), weekly, and on demand. It builds the site and force-pushes `out/` to `gh-pages`.

Manual deploy, if ever needed:

```bash
npm run build
cd out && git init -b gh-pages && git add -A && git commit -m "Deploy" \
  && git push -f https://github.com/devcognix24777/gouridharpana.git gh-pages
```

### Switching GitHub Pages to Actions

1. Repository → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables → add `PAGES_SOURCE` = `actions`.
3. Re-run the workflow. The `deploy-pages` job (actions/upload-pages-artifact + actions/deploy-pages) now publishes, and the gh-pages push is skipped. The `gh-pages` branch can then be deleted.

## Project layout

```
app/[locale]/        pages for each route (en, ml, hi)
app/sitemap.ts       sitemap.xml (all routes × languages, with hreflang)
app/robots.ts        robots.txt
components/          UI: header, footer, hero, gallery + lightbox, timeline, forms, motifs
content/             editable content (JSON + Markdown articles)
dictionaries/        interface text per language (see dictionaries/README.md)
lib/                 i18n, SEO, content loading, form hand-off
public/images/       photographs
docs/                architecture, sitemap, roadmap, admin guide, content checklist
```

## Content rules

Only verified facts are published. Sections whose content must come from the academy (events, testimonials, student achievements, faculty, press, upcoming performances, course fees and durations) render a neutral "to be announced" state until the academy adds entries. See `docs/CONTENT-CHECKLIST.md`.

## Accessibility and motion

Semantic landmarks, skip link, keyboard-operable menus and lightbox (Esc, arrow keys, focus trap), visible focus, form errors linked to fields. All animation respects `prefers-reduced-motion`. The opening screen shows once per browser session, lasts under 1.2 s and never blocks content.
