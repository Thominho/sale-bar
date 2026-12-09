// Náhled motivů bez prohlížeče: vyrenderuje lištu, kartu a ikonu do PNG přes headless Chrome.
// node scripts/preview-art.mjs --out build/art.png [--date 2026-12-20] vanoce advent ...
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
let out = resolve(root, 'build/art.png');
let date = new Date();
const ids = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = resolve(args[++i]);
  else if (args[i] === '--date') date = new Date(args[++i]);
  else ids.push(args[i]);
}

const { byId } = await import(pathToFileURL(resolve(root, 'src/events.js')).href + `?t=${Date.now()}`);
const svg = (part, extra = '') =>
  part ? `<svg viewBox="0 0 ${part.w} ${part.h}" width="${part.w}" height="${part.h}" ${extra}>${part.svg}</svg>` : '<b style="color:red">chybí</b>';

let html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:16px;background:#fff;font:14px system-ui;width:1100px}
.row{margin-bottom:22px}.lab{font:12px ui-monospace;color:#666;margin:0 0 4px}
.bar{height:56px;display:flex;align-items:stretch;gap:16px;padding:0 12px;position:relative;overflow:hidden}
.bar .t{flex:1;align-self:center;font-weight:700}.bar .cta{align-self:center;padding:6px 14px;border-radius:999px;font-weight:600}
.bar svg{display:block;flex:none}.bar .r{align-self:flex-start}
.low{display:flex;gap:16px;margin-top:8px;align-items:flex-start}
.card svg{display:block}.ic{padding:8px}
</style>`;

for (const id of ids) {
  const ev = byId[id];
  const mod = await import(pathToFileURL(resolve(root, `src/art/${id}.js`)).href + `?t=${Date.now()}`);
  const art = typeof mod.default === 'function' ? mod.default({ date }) : mod.default;
  const C = ev?.colors ?? { bg: '#ccc', fg: '#000', accent: '#333', accentFg: '#fff', scene: '#bbb' };
  html += `<div class="row"><p class="lab">${id}</p>
  <div class="bar" style="background:${C.bg};color:${C.fg}">
    ${svg(art.left)}<span class="t">${ev?.title?.cs ?? id} <span style="font-weight:400;color:${C.muted}">Slevy platí do 24. 12.</span></span>
    <span class="cta" style="background:${C.accent};color:${C.accentFg}">Zobrazit nabídku</span>${svg(art.right, 'class="r"')}
  </div>
  <div class="low">
    <div class="card" style="background:${C.scene ?? C.bg}">${svg(art.card)}</div>
    <div class="ic" style="background:${C.bg}">${svg(art.icon)}</div>
    <div class="ic" style="background:${C.bg}">${svg(art.icon, 'style="width:96px;height:96px"')}</div>
    <div class="ic" style="background:#fff">${svg(art.icon, 'style="width:32px;height:32px"')}</div>
  </div></div>`;
}

const htmlPath = out.replace(/\.png$/, '.html');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(htmlPath, html);
const height = 32 + ids.length * 240;
const profile = mkdtempSync(resolve(tmpdir(), 'sale-bar-chrome-'));
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--user-data-dir=${profile}`, '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1.5',
  `--window-size=1132,${height}`, `--screenshot=${out}`, pathToFileURL(htmlPath).href,
], { stdio: 'ignore' });
rmSync(profile, { recursive: true, force: true });
console.log(out);
