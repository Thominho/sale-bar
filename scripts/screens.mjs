// Obrázky pro README a náhled odkazu: assets/showcase.png, assets/showcase-cs.png, docs/og.png
// Potřebuje sestavené docs/ (npm run build) a Google Chrome.
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => resolve(root, ...s);
mkdirSync(p('build'), { recursive: true });
mkdirSync(p('assets'), { recursive: true });

const BARS = [
  { event: 'black-friday', date: '2026-11-24', discount: { cs: 'až 70 %', en: 'up to 70%' } },
  { event: 'vanoce', date: '2026-12-08', discount: '20', code: 'VANOCE' },
  { event: 'velikonoce', date: '2026-03-28', code: 'VAJICKO' },
  { event: 'valentyn', date: '2026-02-03', code: 'LASKA' },
  { event: 'halloween', date: '2026-10-25', discount: '30' },
  { event: 'leto', date: '2026-07-10', discount: { cs: 'až 60 %', en: 'up to 60%' } },
  { event: 'mikulas', date: '2026-12-04', code: 'MIKULAS' },
];

const bar = (b, lang) => {
  const attrs = Object.entries({ ...b, lang, href: '#', dismissible: 'false', countdown: 'off' })
    .map(([k, v]) => `${k}="${typeof v === 'object' ? v[lang] : v}"`).join(' ');
  return `<div style="border-radius:12px;overflow:hidden"><sale-bar ${attrs}></sale-bar></div>`;
};

const page = (body, w) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(p('docs/demo.css')).href}">
<script src="${pathToFileURL(p('docs/sale-bar.js')).href}"></script>
<body style="margin:0;background:#f3f4f1;font-family:'Schibsted Grotesk',sans-serif;width:${w}px">${body}</body>`;

function shot(name, html, w, h, out) {
  const file = p('build', `${name}.html`);
  writeFileSync(file, html);
  const profile = mkdtempSync(resolve(tmpdir(), 'sale-bar-chrome-'));
  execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new', `--user-data-dir=${profile}`, '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1.5', '--virtual-time-budget=4000', `--window-size=${w},${h}`, `--screenshot=${out}`,
    pathToFileURL(file).href,
  ], { stdio: 'ignore' });
  rmSync(profile, { recursive: true, force: true });
  console.log(out);
}

for (const lang of ['en', 'cs']) {
  const body = `<div style="padding:28px;display:grid;gap:10px">${BARS.map((b) => bar(b, lang)).join('')}</div>`;
  const h = 56 + BARS.length * 56 + (BARS.length - 1) * 10;
  shot(`showcase-${lang}`, page(body, 1200), 1200, h, p('assets', lang === 'en' ? 'showcase.png' : 'showcase-cs.png'));
}

const og = `<div style="padding:52px 56px;height:630px;box-sizing:border-box;display:flex;flex-direction:column">
  <div style="font-size:76px;font-weight:800;letter-spacing:-0.04em;line-height:1;color:#1c2024">sale-bar</div>
  <div style="margin-top:14px;font-size:30px;line-height:1.3;color:#5b636b;max-width:900px">Seasonal sale bars for any website. Black Friday, Christmas, Easter and 25 more events.</div>
  <div style="margin-top:auto;display:grid;gap:10px">${BARS.slice(0, 4).map((b) => bar(b, 'en')).join('')}</div>
</div>`;
shot('og', page(og, 1200), 1200, 630, p('docs', 'og.png'));
