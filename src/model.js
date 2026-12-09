import { EVENTS, DEFAULTS, byId } from './events.js';
import { artFor, setArtBase } from './art-loader.js';
import { parseDate, endOfDay, formatDay, formatRemaining } from './dates.js';

const VARIANTS = ['bar', 'card', 'strip', 'ticker', 'banner', 'pill'];

const config = { lang: null, events: {} };

// Globální nastavení: SaleBar.configure({ lang: 'cs', events: { 'black-friday': { title, code, until, … } } })
export function configure(cfg = {}) {
  if (cfg.lang) config.lang = cfg.lang;
  if ('artBase' in cfg) setArtBase(cfg.artBase);
  for (const [id, ov] of Object.entries(cfg.events || {})) {
    config.events[id] = { ...(config.events[id] || {}), ...ov };
  }
  if (typeof document !== 'undefined') {
    document.querySelectorAll('sale-bar').forEach((el) => el.update?.());
  }
  return config;
}

export const getConfig = () => config;

const FAR_PAST = new Date(-8.64e15);
const FAR_FUTURE = new Date(8.64e15);

// Rozsah akce v daném roce, s ohledem na přepsané from/until.
export function rangeOf(ev, year, ov = {}) {
  let start = null;
  let end = null;
  const r = ev.range && ev.range(year);
  if (r) {
    start = r[0];
    end = endOfDay(r[1]);
  } else if (ev.range && !ov.from && !ov.until) {
    return null; // akce v tomto roce nemá datum (např. mimo tabulku)
  }
  if (ov.from) start = parseDate(ov.from, year);
  if (ov.until) end = parseDate(ov.until, year, true);
  if (!start && !end) return null;
  return [start || FAR_PAST, end || FAR_FUTURE];
}

export const autoIds = () => EVENTS.filter((e) => e.auto !== false && !e.manual).map((e) => e.id);

// Akce platné k danému okamžiku, seřazené od nejvhodnější.
export function activeEvents(now, ids, overrides = {}) {
  const list = [];
  const year = now.getFullYear();
  // Bez seznamu: výchozí akce + ty, které mají vlastní nastavení (pokud nejsou disabled)
  const pool = ids?.length ? ids : [...new Set([...autoIds(), ...Object.keys(config.events), ...Object.keys(overrides)])];
  for (const id of pool) {
    const ev = byId[id];
    const ov = { ...(config.events[id] || {}), ...(overrides[id] || {}) };
    if (!ev || ov.disabled) continue;
    const r = rangeOf(ev, year, ov);
    if (r && now >= r[0] && now <= r[1]) list.push({ ev, start: r[0], end: r[1], ov });
  }
  return list.sort(
    (a, b) => (b.ev.priority || 0) - (a.ev.priority || 0) || a.end - a.start - (b.end - b.start),
  );
}

// Kalendář akcí na rok (pro přehledy).
export function calendar(year, ids = EVENTS.filter((e) => !e.manual).map((e) => e.id)) {
  return ids
    .map((id) => {
      const ev = byId[id];
      const r = ev && rangeOf(ev, year, config.events[id] || {});
      return r && { id, ev, start: r[0], end: r[1], auto: ev.auto !== false };
    })
    .filter(Boolean);
}

export function detectLang(el) {
  const raw = (el?.closest?.('[lang]')?.getAttribute('lang') || config.lang || (typeof document !== 'undefined' && document.documentElement.lang) || 'cs').toLowerCase();
  return raw.startsWith('cs') ? 'cs' : 'en';
}

const pick = (v, lang) => (v && typeof v === 'object' ? v[lang] ?? v.cs : v);

export function formatDiscount(v, lang) {
  if (v == null || v === '') return '';
  const s = String(v).trim();
  const num = s.match(/^[-−]?\s*(\d+(?:[.,]\d+)?)\s*%?$/);
  if (num) return lang === 'cs' ? `−${num[1]} %` : `−${num[1]}%`;
  return s;
}

// Vše potřebné k vykreslení jedné lišty.
// opts: { event, lang, variant, now, start, end, title, text, cta, href, code, discount, countdown, dismissible, effects }
export function buildModel(opts) {
  const ev = byId[opts.event];
  if (!ev) return null;
  const lang = opts.lang || 'cs';
  const ov = { ...(config.events[ev.id] || {}), ...(opts.overrides || {}) };
  // nastavení konkrétní akce (JSON, configure) má přednost před obecnými atributy
  const o = (k) => ov[k] ?? opts[k];

  const now = opts.now || new Date();
  let end = opts.end || null;
  let start = opts.start || null;
  if (!end) {
    const r = rangeOf(ev, now.getFullYear(), { from: o('from'), until: o('until') });
    if (r && r[1] !== FAR_FUTURE && r[1] >= now) end = r[1];
    if (r && r[0] !== FAR_PAST) start = r[0];
  }

  const fill = (s) => {
    if (!s) return '';
    if (s.includes('{end}') && !end) return '';
    const day = end ? formatDay(end, lang) : '';
    // české datum končí tečkou („24. 12.“), druhou tečku za ním vynecháme
    return s.replace(/\{end\}(\.)?/, (_, dot) => day + (dot && !day.endsWith('.') ? '.' : ''));
  };

  // undefined = kresba se ještě načítá, null = nenačetla se (lišta se ukáže bez ní)
  const art = artFor(ev.id, { date: now, lang });

  const countdownMode = o('countdown') ?? ev.countdown ?? 'auto';
  const remaining = end ? end - now : Infinity;
  const showCountdown =
    !!end && remaining > 0 && countdownMode !== 'off' && countdownMode !== 'false' &&
    (countdownMode === 'on' || countdownMode === 'true' || countdownMode === '' || remaining < 7 * 86400000);

  return {
    id: ev.id,
    ev,
    lang,
    variant: VARIANTS.includes(opts.variant) ? opts.variant : 'bar',
    colors: { ...ev.colors, ...(ov.colors || {}) },
    titleClass: ev.titleClass || '',
    title: ov.heading || ov.title || opts.title || pick(ev.title, lang),
    text: fill(o('text') ?? pick(ev.text, lang)),
    cta: o('cta') || pick(ev.cta || DEFAULTS.cta, lang),
    href: o('href') || '',
    code: o('code') || '',
    discount: formatDiscount(o('discount'), lang),
    start,
    end,
    showCountdown,
    countdownLabel: pick(ev.countdownLabel || DEFAULTS.countdownLabel, lang),
    remainingText: showCountdown ? formatRemaining(remaining, lang) : '',
    art,
    particles: opts.effects === 'off' ? null : ev.particles,
    dismissible: opts.dismissible !== false,
    labels: Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) => [k, pick(v, lang)])),
  };
}
