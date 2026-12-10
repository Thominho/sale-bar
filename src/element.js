import css from '../build/sale-bar.css';
import { activeEvents, buildModel, detectLang } from './model.js';
import { render } from './render.js';
import { parseDate, formatRemaining } from './dates.js';
import { loadArt } from './art-loader.js';

let sheet = null;
function styles(root) {
  try {
    if (!sheet) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
    }
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement('style');
    style.textContent = css;
    root.prepend(style);
  }
}

const ATTRS = [
  'event', 'events', 'date', 'lang', 'variant', 'position', 'heading', 'text', 'cta', 'href', 'code',
  'discount', 'from', 'until', 'countdown', 'dismissible', 'effects',
];

const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function storage() {
  try { return window.localStorage; } catch { return null; }
}

export class SaleBarElement extends HTMLElement {
  static observedAttributes = ATTRS;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    styles(this.shadowRoot);
    this._key = '';
    this._timer = 0;
    this._offset = 0;
    this._shownId = '';
    this.shadowRoot.addEventListener('click', (e) => this._onClick(e));
  }

  connectedCallback() {
    this.update();
    if (typeof ResizeObserver !== 'undefined') {
      this._ro ??= new ResizeObserver(() => {
        if (this._model?.variant === 'ticker') this._measureTicker();
        else this._fitLater();
      });
      this._ro.observe(this);
    }
    // Písmo webu se může načíst až po liště a texty pak mají jinou šířku.
    this._onFonts ??= () => this._fitLater();
    document.fonts?.addEventListener?.('loadingdone', this._onFonts);
  }

  disconnectedCallback() {
    clearTimeout(this._timer);
    cancelAnimationFrame(this._fitFrame);
    this._ro?.disconnect();
    document.fonts?.removeEventListener?.('loadingdone', this._onFonts);
  }

  attributeChangedCallback() {
    if (this.isConnected) this.update();
  }

  // Aktuální čas (případně posunutý atributem date nebo ?sale-bar-date= pro náhled)
  now() {
    const forced = this.getAttribute('date') || new URLSearchParams(location.search).get('sale-bar-date');
    if (!forced) return new Date();
    const t = parseDate(forced, new Date().getFullYear());
    if (!t) return new Date();
    if (!/[T ]\d/.test(forced)) {
      const real = new Date();
      t.setHours(real.getHours(), real.getMinutes(), real.getSeconds());
    }
    if (this._forced !== forced) {
      this._forced = forced;
      this._offset = t - Date.now();
    }
    return new Date(Date.now() + this._offset);
  }

  _overrides() {
    const script = this.querySelector('script[type="application/json"]');
    if (!script) return {};
    if (script._parsed) return script._parsed;
    try {
      script._parsed = JSON.parse(script.textContent);
    } catch (err) {
      console.warn('[sale-bar] Neplatný JSON v <script type="application/json">:', err.message);
      script._parsed = {};
    }
    return script._parsed;
  }

  get model() {
    return this._model || null;
  }

  update() {
    clearTimeout(this._timer);
    const now = this.now();
    const attr = (n) => this.getAttribute(n);
    const overrides = this._overrides();
    let id = attr('event') || 'auto';
    let start = null;
    let end = null;

    if (id === 'auto') {
      const ids = (attr('events') || '').split(',').map((s) => s.trim()).filter(Boolean);
      const active = activeEvents(now, ids, overrides)[0];
      if (!active) return this._hide(now);
      id = active.ev.id;
      start = active.start;
      if (active.end.getFullYear() < 9999) end = active.end;
    }

    const m = buildModel({
      event: id,
      lang: attr('lang') ? (attr('lang').startsWith('cs') ? 'cs' : 'en') : detectLang(this),
      variant: attr('variant'),
      now,
      start,
      end,
      title: attr('heading'),
      text: attr('text'),
      cta: attr('cta'),
      href: attr('href'),
      code: attr('code'),
      discount: attr('discount'),
      from: attr('from'),
      until: attr('until'),
      countdown: attr('countdown'),
      dismissible: attr('dismissible') !== 'false',
      effects: attr('effects'),
      overrides: overrides[id],
    });
    this._model = m;
    if (!m) return this._hide(now);
    if (this._isDismissed(m)) return this._hide(now);

    // Kresba akce se stahuje zvlášť. Proužek ji nepotřebuje.
    if (m.art === undefined && m.variant !== 'strip') {
      loadArt(m.id).then(() => { if (this.isConnected) this.update(); });
      if (!this._key && !this._artLate) {
        // první zobrazení chvíli počká, ať se karta nebo banner hned po objevení nepřekreslí
        clearTimeout(this._artWait);
        this._artWait = setTimeout(() => { this._artLate = true; this.update(); }, 1200);
        return;
      }
    }
    clearTimeout(this._artWait);

    const reduced = reducedMotion();
    const key = JSON.stringify([m.id, m.lang, m.variant, m.title, m.text, m.cta, m.href, m.code, m.discount, m.showCountdown, m.dismissible, !!m.particles, reduced, m.colors]) +
      (m.art?.left?.svg?.length || 0);
    const fresh = key !== this._key;
    if (fresh) {
      this._key = key;
      this.shadowRoot.innerHTML = render(m, { reduced });
      if (m.variant === 'ticker') this._measureTicker();
    }
    this.hidden = false;
    if (fresh) this._fit();
    this.setAttribute('data-event', m.id);
    if (this._shownId !== m.id) {
      this._shownId = m.id;
      this._emit('sale-bar:show', { event: m.id });
    }
    this._tick(m);
  }

  // Rychlost běžícího textu podle skutečné šířky (≈ 45 px za sekundu).
  // Skupina musí být aspoň tak široká jako lišta, jinak by na konci smyčky zůstala mezera.
  _measureTicker() {
    const track = this.shadowRoot.querySelector('[data-track]');
    const [a, b] = track ? track.children : [];
    const need = track?.parentElement.offsetWidth;
    if (!a || !b || !need) return;
    for (let i = 0; a.offsetWidth < need && i < 60; i++) {
      a.append(a.lastElementChild.cloneNode(true));
      b.append(b.lastElementChild.cloneNode(true));
    }
    track.style.setProperty('--sb-dur', `${Math.max(20, Math.round(a.offsetWidth / 45))}s`);
  }

  // Když se obsah lišty nebo proužku nevejde, ustoupí křížek, a když ani to nestačí, také
  // obrázek vlevo. Na úzkém telefonu nebo se zvětšeným písmem se pak kód vejde vedle nadpisu
  // a text pod ním zůstane vidět. Co nepomůže, zůstane na místě.
  _fit() {
    const box = this.shadowRoot.firstElementChild;
    const part = box?.getAttribute('part');
    if (part !== 'bar' && part !== 'strip') return;
    const p = box.querySelector('p');
    const steps = ['close', 'icon'].filter((s) => box.querySelector(`[data-${s}]`));
    if (!p || !steps.length) return;
    box.removeAttribute('data-tight');
    let missing = this._missing(p);
    let keep = '';
    for (let i = 1; missing && i <= steps.length; i++) {
      const hide = steps.slice(0, i).join(' ');
      box.setAttribute('data-tight', hide);
      const now = this._missing(p);
      if (now < missing) [missing, keep] = [now, hide];
    }
    if (keep) box.setAttribute('data-tight', keep);
    else box.removeAttribute('data-tight');
  }

  // Kolik se nevejde: schovaný řádek váží nejvíc, k tomu pixely zkrácených textů,
  // které jsou vidět celé (zkrácení textu na schovaném řádku nikdo nevidí).
  _missing(p) {
    const bottom = p.getBoundingClientRect().bottom + 1;
    let px = p.scrollHeight > p.clientHeight + 1 ? 1e6 : 0;
    for (const el of p.querySelectorAll('.truncate')) {
      if (el.getBoundingClientRect().bottom <= bottom) px += Math.max(0, el.scrollWidth - el.clientWidth);
    }
    return px;
  }

  // Po změně šířky až v dalším snímku: změna výšky uvnitř ResizeObserveru by hlásila smyčku.
  _fitLater() {
    cancelAnimationFrame(this._fitFrame);
    this._fitFrame = requestAnimationFrame(() => this._fit());
  }

  _tick(m) {
    const node = this.shadowRoot.querySelector('[data-countdown]');
    const step = () => {
      const now = this.now();
      if (m.end && now > m.end) return this.update();
      if (node && m.end) node.textContent = formatRemaining(m.end - now, m.lang);
      this._timer = setTimeout(step, node ? 1000 - (Date.now() % 1000) + 5 : 60000);
    };
    this._timer = setTimeout(step, node ? 1000 - (Date.now() % 1000) + 5 : 60000);
  }

  _hide(now) {
    this.hidden = true;
    this._key = '';
    this._shownId = '';
    this.shadowRoot.innerHTML = '';
    this.removeAttribute('data-event');
    // za minutu zkusit znovu (začátek další akce)
    this._timer = setTimeout(() => this.update(), 60000);
  }

  _storageKey(m) {
    const day = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const stamp = this.getAttribute('dismiss-key') || (m.start ? day(m.start) : m.end ? day(m.end) : m.code || '');
    return `sale-bar:${m.id}:${stamp}`;
  }

  _isDismissed(m) {
    return storage()?.getItem(this._storageKey(m)) === '1';
  }

  close() {
    const m = this._model;
    if (!m) return;
    storage()?.setItem(this._storageKey(m), '1');
    this._emit('sale-bar:close', { event: m.id });
    const box = this.shadowRoot.firstElementChild;
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      this.style.overflow = '';
      this._hide();
    };
    if (!box || reducedMotion() || document.hidden) return done();
    const anim = m.variant === 'card' || m.variant === 'pill'
      ? box.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px)' }], { duration: 200, easing: 'ease-in' })
      : this.animate([{ height: `${this.offsetHeight}px` }, { height: '0px' }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)' });
    this.style.overflow = 'hidden';
    anim.onfinish = done;
    // pojistka: v neaktivní záložce animace nemusí doběhnout
    setTimeout(done, 400);
  }

  async _onClick(e) {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.hasAttribute('data-close')) return this.close();
    if (t.hasAttribute('data-cta')) return this._emit('sale-bar:click', { event: this._model?.id, href: t.href });
    if (t.hasAttribute('data-copy')) {
      const code = t.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        return;
      }
      const label = t.querySelector('[data-code-label]');
      if (label) {
        label.textContent = this._model.labels.copied;
        setTimeout(() => { label.textContent = code; }, 1600);
      }
      this._emit('sale-bar:copy', { event: this._model?.id, code });
    }
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }
}
