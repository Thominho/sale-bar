import { SaleBarElement } from './element.js';
import { EVENTS } from './events.js';
import { configure, activeEvents, calendar, buildModel } from './model.js';
import { render } from './render.js';
import * as dates from './dates.js';
import ART from './art/index.js';

// Statické HTML s třídami Tailwindu v4 (bez JavaScriptu: bez odpočtu a zavírání).
export function toHTML(opts = {}) {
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
  // Ikona akce jako <svg> (např. pro vlastní přehledy)
  icon(id, date = new Date()) {
    const a = typeof ART[id] === 'function' ? ART[id]({ date }) : ART[id];
    const p = a && a.icon;
    return p ? `<svg viewBox="0 0 ${p.w} ${p.h}" aria-hidden="true" focusable="false">${p.svg}</svg>` : '';
  },
  dates,
};

if (typeof customElements !== 'undefined' && !customElements.get('sale-bar')) {
  customElements.define('sale-bar', SaleBarElement);
}
if (typeof window !== 'undefined') window.SaleBar = SaleBar;

export { SaleBarElement, EVENTS, configure };
export default SaleBar;
