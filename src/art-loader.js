// Kresby se načítají až podle akce, která se má ukázat: dist/art/<id>.js vedle hlavního skriptu.
// Adresa se odvodí z <script src> (případně z import.meta.url u ES modulu),
// nebo ji nastavíte sami: SaleBar.configure({ artBase: 'https://example.com/js/sale-bar/' }).

const SCRIPT = typeof document !== 'undefined' && document.currentScript && document.currentScript.src;
// __MODULE_URL__ nahradí build: v ES modulu import.meta.url, v běžném skriptu undefined
const MODULE_URL = typeof __MODULE_URL__ !== 'undefined' ? __MODULE_URL__ : undefined;
const DEFAULT_BASE = SCRIPT || MODULE_URL || (typeof location !== 'undefined' ? location.href : '');

let base = null;
const cache = new Map(); // id → { state: 'loading' | 'ok' | 'error', value, promise }

export function setArtBase(url) {
  // relativní adresu ('/js/sale-bar/') vztáhnout ke stránce
  const page = typeof document !== 'undefined' ? document.baseURI : DEFAULT_BASE;
  try {
    const dir = String(url).replace(/\/?$/, '/');
    base = url ? (page ? new URL(dir, page) : new URL(dir)).href : null;
  } catch {
    console.warn(`[sale-bar] Neplatná adresa kreseb artBase: ${url}`);
    base = null;
  }
  // po změně adresy zkusit znovu ty, které se nenačetly
  for (const [id, c] of cache) if (c.state === 'error') cache.delete(id);
}

export function artUrl(id) {
  return new URL(`art/${id}.js`, base || DEFAULT_BASE).href;
}

export function loadArt(id) {
  let c = cache.get(id);
  if (!c) {
    c = { state: 'loading', value: null };
    c.promise = Promise.resolve()
      .then(() => import(/* @vite-ignore */ /* webpackIgnore: true */ artUrl(id)))
      .then((mod) => {
        c.state = 'ok';
        c.value = mod.default;
        return c.value;
      })
      .catch((err) => {
        c.state = 'error';
        console.warn(`[sale-bar] Kresba pro „${id}“ se nenačetla, lišta bude bez ní:`, err.message);
        return null;
      });
    cache.set(id, c);
  }
  return c.promise;
}

// Kresba, pokud už je načtená. undefined = ještě se načítá (nebo nezačala), null = nepodařilo se.
export function artFor(id, ctx) {
  const c = cache.get(id);
  if (!c || c.state === 'loading') return undefined;
  if (c.state === 'error') return null;
  return typeof c.value === 'function' ? c.value(ctx) : c.value;
}
