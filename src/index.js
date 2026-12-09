import { SaleBarElement } from './element.js';
import { EVENTS } from './events.js';
import { configure, activeEvents, calendar, buildModel } from './model.js';
import { render } from './render.js';
import * as dates from './dates.js';
import { loadArt, artFor } from './art-loader.js';

// Statické HTML s třídami Tailwindu v4 (bez JavaScriptu: bez odpočtu a zavírání).
// Vrací Promise, protože si nejdřív načte kresbu akce.
export async function toHTML(opts = {}) {
  if (opts.event && opts.variant !== 'strip') await loadArt(opts.event);
  const m = buildModel({ lang: 'cs', ...opts, now: opts.now || new Date() });
  return m ? render(m, { interactive: false }) : '';
}

export const SaleBar = {
  version: '__VERSION__',
  events: EVENTS,
  configure,
  // Které akce platí k danému dni: SaleBar.active(new Date('2026-11-27'))
  active: (date = new Date(), ids) => activeEvents(date, ids).map((a) => ({ id: a.ev.id, start: a.start, end: a.end })),
  calendar,
  toHTML,
  // Ikona akce jako <svg> (např. pro vlastní přehledy). Vrací Promise.
  async icon(id, date = new Date()) {
    await loadArt(id);
    const p = artFor(id, { date })?.icon;
    return p ? `<svg viewBox="0 0 ${p.w} ${p.h}" aria-hidden="true" focusable="false">${p.svg}</svg>` : '';
  },
  // Načte kresby předem: SaleBar.loadArt(['vanoce', 'black-friday']), bez argumentu všechny
  loadArt: (ids) => Promise.all([].concat(ids ?? EVENTS.map((e) => e.id)).map(loadArt)),
  dates,
};

if (typeof customElements !== 'undefined' && !customElements.get('sale-bar')) {
  customElements.define('sale-bar', SaleBarElement);
}
if (typeof window !== 'undefined') window.SaleBar = SaleBar;

export { SaleBarElement, EVENTS, configure };
export default SaleBar;
