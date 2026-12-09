// Sestavení: Tailwind → CSS pro Shadow DOM → jeden soubor dist/sale-bar.js (+ ESM) a demo v docs/.
// node scripts/build.mjs [--watch]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, watch, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => resolve(root, ...s);
const pkg = JSON.parse(readFileSync(p('package.json'), 'utf8'));
const tw = p('node_modules/.bin/tailwindcss');

mkdirSync(p('build'), { recursive: true });
mkdirSync(p('dist'), { recursive: true });

// Najde blok začínající na `start` a vrátí index jeho uzavírací závorky
function blockEnd(css, open) {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return i;
  }
  return -1;
}

// Tailwind v4 nastavuje výchozí hodnoty --tw-* přes @property, které uvnitř Shadow DOM nefunguje.
// Má pro starší prohlížeče záložní blok podmíněný @supports – ten zde zpřístupníme vždy.
function fixForShadowDom(css) {
  const marker = '@layer properties{@supports';
  const at = css.indexOf(marker);
  if (at === -1) return css;
  const supportsStart = at + '@layer properties{'.length;
  const braceOpen = css.indexOf('{', supportsStart);
  const braceClose = blockEnd(css, braceOpen);
  const inner = css.slice(braceOpen + 1, braceClose).replace(/(^|[,{])\*,/, '$1:host,*,');
  return css.slice(0, supportsStart) + inner + css.slice(braceClose + 1);
}

function buildCss(input, output, { shadow = false } = {}) {
  execFileSync(tw, ['-i', input, '-o', output, '--minify'], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
  if (shadow) writeFileSync(output, fixForShadowDom(readFileSync(output, 'utf8')));
}

async function buildJs() {
  const common = {
    entryPoints: [p('src/index.js')],
    bundle: true,
    loader: { '.css': 'text' },
    define: { __VERSION__: JSON.stringify(pkg.version) },
    legalComments: 'none',
    target: ['es2020'],
    banner: { js: `/*! sale-bar v${pkg.version} | MIT | https://github.com/Thominho/sale-bar */` },
  };
  await Promise.all([
    esbuild.build({ ...common, outfile: p('dist/sale-bar.js'), format: 'iife', minify: true }),
    esbuild.build({ ...common, outfile: p('dist/sale-bar.esm.js'), format: 'esm', minify: true }),
  ]);
  copyFileSync(p('src/sale-bar.d.ts'), p('dist/sale-bar.d.ts'));
  // __VERSION__ je v řetězci, define ho nenahradí
  for (const f of ['dist/sale-bar.js', 'dist/sale-bar.esm.js']) {
    writeFileSync(p(f), readFileSync(p(f), 'utf8').replace('__VERSION__', pkg.version));
  }
}

function buildDocs() {
  copyFileSync(p('dist/sale-bar.js'), p('docs/sale-bar.js'));
  buildCss(p('docs/demo.src.css'), p('docs/demo.css'));
  const fontDir = p('node_modules/@fontsource-variable/schibsted-grotesk/files');
  mkdirSync(p('docs/fonts'), { recursive: true });
  for (const f of readdirSync(fontDir)) {
    if (/latin(-ext)?-wght-normal\.woff2$/.test(f)) copyFileSync(resolve(fontDir, f), p('docs/fonts', f));
  }
  copyFileSync(resolve(fontDir, '../LICENSE'), p('docs/fonts/OFL-LICENSE.txt'));
}

async function build() {
  const t = Date.now();
  buildCss(p('src/styles.css'), p('build/sale-bar.css'), { shadow: true });
  await buildJs();
  if (existsSync(p('docs/demo.src.css'))) buildDocs();
  const size = readFileSync(p('dist/sale-bar.js')).length;
  console.log(`hotovo za ${Date.now() - t} ms, dist/sale-bar.js ${(size / 1024).toFixed(1)} kB`);
}

await build();

if (process.argv.includes('--watch')) {
  let timer = null;
  const again = () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((e) => console.error(e.message)), 120);
  };
  watch(p('src'), { recursive: true }, again);
  watch(p('docs'), { recursive: false }, (_, f) => {
    if (f && /(index\.html|demo\.js|demo\.src\.css)$/.test(f)) again();
  });
  console.log('sleduji změny…');
}
