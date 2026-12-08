// Runs after `next build`: adds files GitHub Pages needs to the static export.
import { writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const out = join(process.cwd(), 'out');
if (!existsSync(out)) {
  console.error('postbuild: out/ not found');
  process.exit(1);
}
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '/gouridharpana';

// Stop GitHub Pages from running Jekyll (which would hide the _next folder).
writeFileSync(join(out, '.nojekyll'), '');

// A branded, dependency-free 404 page (GitHub Pages serves /404.html for missing paths).
writeFileSync(
  join(out, '404.html'),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found | Gouridharpana Dance Academy</title><meta name="robots" content="noindex">
<link rel="icon" href="${base}/favicon.svg">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf6ec;color:#231815;font-family:Georgia,'Times New Roman',serif;text-align:center;padding:2rem}
h1{color:#5c1a1f;font-weight:500;font-size:clamp(2.4rem,6vw,4rem);margin:.2em 0}p{color:#5d4c44;font-family:system-ui,sans-serif}
a{color:#5c1a1f}.rule{width:8rem;height:1px;background:#b8892f;margin:1.5rem auto}nav a{margin:0 .6rem;font-family:system-ui,sans-serif}</style></head>
<body><main><p style="letter-spacing:.2em;text-transform:uppercase;font-size:.75rem;color:#7a5716">Gouridharpana Dance Academy</p>
<h1>This page could not be found</h1><div class="rule"></div>
<p>The page may have moved. Please continue from the home page.</p>
<nav><a href="${base}/en/">English</a><a href="${base}/ml/" lang="ml">മലയാളം</a><a href="${base}/hi/" lang="hi">हिन्दी</a></nav></main></body></html>`,
);
console.log('postbuild: wrote out/.nojekyll and out/404.html');
