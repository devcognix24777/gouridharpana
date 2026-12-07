# Gouridharpana Dance Academy — Luxury Edition

Concept website for **Dr. Kalamandalam Dhanusha Sanyal** and Gouridharpana Dance Academy (Mohiniyattam, Thrissur, Kerala). Guinness World Record: Largest Mohiniyattam Dance, 4,210 dancers, Thrissur, 18 January 2020.

## Run locally
Static site, no build step. Open `index.html` or serve the folder:

```bash
python3 -m http.server 8080
```

## Deploy
Works as-is on GitHub Pages (Settings → Pages → Deploy from branch `main`, root), Netlify or Vercel.

## Design
Light (default) and dark themes with a toggle; editorial layout; Instagram/Facebook videos load on click.


HTML/CSS/JS, GSAP + ScrollTrigger, Lenis smooth scroll, SplitType (CDN). Graceful fallbacks and `prefers-reduced-motion` support.

## Before going live
- Confirm all facts, contacts and fees with the academy.
- Photos in `assets/` were sourced from her public social profiles at low resolution; replace with licensed, high-resolution originals. No AI imagery is used.
- The waitlist form is front-end only; connect it to a form backend.
