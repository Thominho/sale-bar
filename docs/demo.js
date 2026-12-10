/* Demo stránka sale-bar. Bez závislostí, jen window.SaleBar. */
(() => {
  const SB = window.SaleBar;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CDN = 'https://cdn.jsdelivr.net/gh/Thominho/sale-bar@0.4.2/dist/sale-bar.js';

  const T = {
    en: {
      star: 'Star on GitHub',
      h1: 'Sale bars for the whole year',
      lead: "Put one tag on your site. The bar shows Black Friday, Christmas, Easter or Mother's Day by itself, always on the right dates, with art for every event.",
      copy: 'Copy', copied: 'Copied',
      yearTitle: 'The year at a glance',
      yearHelp: 'Drag the marker or click a day. The bar at the top of this page shows what your visitors would see that day.',
      today: 'Today',
      optIn: 'Events with an empty box are off by default. Tick them to include them in event="auto".',
      shows: 'The bar shows', none: 'No event that day, the bar stays hidden',
      galleryTitle: 'All {n} events',
      galleryHelp: 'Every bar can be copied as a tag for any website, or as plain HTML with Tailwind CSS v4 classes.',
      variantBar: 'Bar', variantCard: 'Card', variantStrip: 'Strip', variantTicker: 'Ticker', variantBanner: 'Banner', variantPill: 'Pill',
      copyTag: 'Copy tag', copyTw: 'Copy Tailwind HTML',
      kindAuto: 'automatic', kindOpt: 'opt-in', kindManual: 'any time',
      configTitle: 'Make your own',
      configHelp: 'Fill in your offer and copy the code. Empty fields keep the default text for the event.',
      fEvent: 'Event', fHeading: 'Heading', fText: 'Text', fDiscount: 'Discount', fCode: 'Code', fCta: 'Button', fHref: 'Link',
      fUntil: 'Ends', fCountdown: 'Countdown', cdAuto: 'Last 7 days', cdOn: 'Always', cdOff: 'Never',
      fVariant: 'Look', fEffects: 'Snow, hearts, leaves and other effects',
      tabTag: 'Any website', tabTailwind: 'Tailwind HTML',
      tailwindNote: 'Plain HTML for sites built with Tailwind CSS v4. It has no countdown and no close button, because those need the script.',
      installTitle: 'Install',
      step1: 'Add the script', step1b: 'once, before </body>.',
      step2: 'Place the bar', step2b: 'where it should appear, usually first in <body>.',
      step3: 'Set your offers', step3b: 'per event, if you want different texts or dates.',
      docsMore: 'Attributes, events and the JavaScript API are described in the',
      footer: 'MIT licence. If sale-bar saves you some time, a star on GitHub helps other people find it. Thank you!',
    },
    cs: {
      star: 'Hvězda na GitHubu',
      h1: 'Akční lišty na celý rok',
      lead: 'Na web vložíte jednu značku. Lišta sama ukáže Black Friday, Vánoce, Velikonoce nebo Den matek, vždy ve správné dny a s obrázky ke každé akci.',
      copy: 'Kopírovat', copied: 'Zkopírováno',
      yearTitle: 'Celý rok na jednom místě',
      yearHelp: 'Posuňte značku nebo klikněte na den. Lišta nahoře na stránce ukazuje, co by ten den viděli vaši návštěvníci.',
      today: 'Dnes',
      optIn: 'Akce s prázdným políčkem jsou ve výchozím stavu vypnuté. Zaškrtnutím je zařadíte do event="auto".',
      shows: 'Lišta ukazuje', none: 'Ten den žádná akce, lišta je skrytá',
      galleryTitle: 'Všech {n} akcí',
      galleryHelp: 'Každou lištu můžete zkopírovat jako značku pro libovolný web, nebo jako čisté HTML s třídami Tailwind CSS v4.',
      variantBar: 'Lišta', variantCard: 'Karta', variantStrip: 'Proužek', variantTicker: 'Běžící text', variantBanner: 'Banner', variantPill: 'Pilulka',
      copyTag: 'Kopírovat značku', copyTw: 'Kopírovat Tailwind HTML',
      kindAuto: 'automaticky', kindOpt: 'po zapnutí', kindManual: 'kdykoli',
      configTitle: 'Vlastní lišta',
      configHelp: 'Vyplňte svou nabídku a zkopírujte kód. Prázdná pole nechají výchozí text akce.',
      fEvent: 'Akce', fHeading: 'Nadpis', fText: 'Text', fDiscount: 'Sleva', fCode: 'Kód', fCta: 'Tlačítko', fHref: 'Odkaz',
      fUntil: 'Konec', fCountdown: 'Odpočet', cdAuto: 'Posledních 7 dní', cdOn: 'Vždy', cdOff: 'Nikdy',
      fVariant: 'Vzhled', fEffects: 'Sníh, srdíčka, listí a další efekty',
      tabTag: 'Libovolný web', tabTailwind: 'Tailwind HTML',
      tailwindNote: 'Čisté HTML pro weby postavené na Tailwind CSS v4. Nemá odpočet ani zavírací tlačítko, ty potřebují skript.',
      installTitle: 'Instalace',
      step1: 'Přidejte skript', step1b: 'jednou, před </body>.',
      step2: 'Vložte lištu', step2b: 'tam, kde se má zobrazit, obvykle hned za <body>.',
      step3: 'Nastavte nabídky', step3b: 'pro jednotlivé akce, pokud chcete jiné texty nebo data.',
      docsMore: 'Všechny atributy, události a JavaScript API popisuje',
      footer: 'Licence MIT. Pokud vám sale-bar ušetří čas, hvězda na GitHubu pomůže, aby ho našli i další. Děkuji!',
    },
  };

  // Ukázkové nabídky v galerii
  const SAMPLE = {
    'novy-rok': { discount: '40' }, 'zimni-vyprodej': { discount: { cs: 'až 50 %', en: 'up to 50%' } },
    valentyn: { code: 'LASKA' }, mdz: { discount: '15' }, jaro: { discount: '20', code: 'JARO20' },
    velikonoce: { code: 'VAJICKO' }, carodejnice: { discount: '30' }, 'den-matek': { code: 'MAMINKA' },
    'den-deti': { discount: '25' }, 'den-otcu': { code: 'TATA' }, leto: { discount: { cs: 'až 60 %', en: 'up to 60%' } },
    skola: { discount: '15' }, podzim: { discount: '30', code: 'PODZIM' }, halloween: { code: 'BUBU' },
    'singles-day': { discount: '11' }, 'svaty-martin': { cta: { cs: 'Rezervovat stůl', en: 'Book a table' } },
    'black-friday': { discount: { cs: 'až 70 %', en: 'up to 70%' } }, 'cyber-monday': { code: 'CYBER' },
    advent: { discount: '20' }, mikulas: { code: 'MIKULAS' }, vanoce: { discount: '20', code: 'VANOCE' },
    povanocni: { discount: '50' }, silvestr: { discount: '30' }, vyprodej: { discount: { cs: 'až 80 %', en: 'up to 80%' } },
    'flash-sale': { discount: '40' }, vyroci: { code: 'NAROZENINY' },
    'cinsky-novy-rok': { discount: '18' }, masopust: { code: 'KOBLIHA' }, 'sv-patrik': { discount: '17' },
    'den-ucitelu': { discount: '15' }, april: { discount: '25' }, 'den-zeme': { code: 'ZEME' },
    'den-piva': { discount: '20' }, 'den-zvirat': { code: 'TLAPKA' }, otevreni: { discount: '10' },
  };

  let lang = (navigator.language || 'en').toLowerCase().startsWith('cs') ? 'cs' : 'en';
  const t = (k) => String(T[lang][k] ?? T.en[k] ?? k).replace('{n}', SB.events.length);
  const name = (ev) => ev.name[lang] || ev.name.cs;
  const val = (v) => (v && typeof v === 'object' ? v[lang] : v);

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fmt = (d, opts) => d.toLocaleDateString(lang === 'cs' ? 'cs-CZ' : 'en-GB', opts);
  const fmtShort = (d) => fmt(d, { day: 'numeric', month: lang === 'cs' ? 'numeric' : 'short' });
  const daysIn = (y) => (new Date(y, 1, 29).getMonth() === 1 ? 366 : 365);
  const dayOfYear = (d) => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 1)) / 864e5);

  const live = $('#live');
  const today = new Date();
  const state = {
    year: today.getFullYear(),
    day: dayOfYear(today),
    included: new Set(SB.events.filter((e) => e.auto !== false && !e.manual).map((e) => e.id)),
    variant: 'bar',
  };
  const defaultIncluded = [...state.included].sort().join(',');
  const dateOf = () => new Date(state.year, 0, 1 + state.day);

  // ---------- kopírování ----------
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = t('copied');
    setTimeout(() => { btn.textContent = old; }, 1400);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy-from]');
    if (b) copy($('#' + b.dataset.copyFrom).textContent, b);
  });

  // ---------- kód nahoře ----------
  function eventsAttr() {
    const now = [...state.included].sort().join(',');
    return now === defaultIncluded ? '' : ` events="${SB.events.filter((e) => state.included.has(e.id)).map((e) => e.id).join(',')}"`;
  }
  function heroCode() {
    $('#hero-code').textContent = `<script src="${CDN}" defer></script>\n<sale-bar event="auto"${eventsAttr()} href="/akce"></sale-bar>`;
    $('#install-script').textContent = `<script src="${CDN}" defer></script>`;
    $('#install-json').textContent = `<sale-bar event="auto" href="/akce">
  <script type="application/json">
  {
    "black-friday": { "discount": "50", "code": "BF50" },
    "vanoce": { "heading": "${lang === 'cs' ? 'Vánoce u nás' : 'Christmas at our shop'}" },
    "doruceni-do-vanoc": { "until": "12-18" }
  }
  </script>
</sale-bar>`;
  }

  // ---------- kalendář ----------
  const timeline = $('#timeline');
  const LABEL = '13rem';

  function buildTimeline() {
    const y = state.year;
    const total = daysIn(y);
    const cal = SB.calendar(y).sort((a, b) => a.start - b.start || a.end - b.end);
    const pct = (d) => (dayOfYear(d) / total) * 100;
    const months = Array.from({ length: 12 }, (_, m) => {
      const start = new Date(y, m, 1);
      return { left: pct(start), label: fmt(start, { month: 'short' }).replace('.', '') };
    });

    timeline.innerHTML = `
      <div class="grid" style="grid-template-columns:${LABEL} 1fr">
        <div></div>
        <div class="relative h-6 text-xs font-semibold text-mute">${months
          .map((m) => `<span class="absolute top-0" style="left:${m.left}%"><span class="pl-1.5">${m.label}</span></span>`)
          .join('')}</div>
      </div>
      <div class="relative" id="rows">
        <div class="pointer-events-none absolute inset-y-0 right-0" style="left:${LABEL}">
          ${months.map((m) => `<span class="absolute inset-y-0 w-px bg-line/70" style="left:${m.left}%"></span>`).join('')}
          <span id="marker" class="absolute inset-y-[-1.5rem] z-10 w-0.5 -translate-x-1/2 bg-ink"></span>
        </div>
        ${cal
          .map((c) => {
            const left = pct(c.start);
            const width = Math.max(0.55, ((dayOfYear(c.end) - dayOfYear(c.start) + 1) / total) * 100);
            const on = state.included.has(c.id);
            return `<div class="grid h-8 items-center" style="grid-template-columns:${LABEL} 1fr" data-row="${c.id}">
              <label class="flex min-w-0 cursor-pointer items-center gap-2 pr-3 text-sm">
                <input type="checkbox" class="size-3.5 shrink-0 accent-ink" data-include="${c.id}" ${on ? 'checked' : ''}>
                <span class="size-6 shrink-0 rounded-[5px] p-0.5 [&>svg]:size-full" style="background:${c.ev.colors.bg}" data-icon="${c.id}"></span>
                <span class="truncate" data-name>${name(c.ev)}</span>
              </label>
              <div class="relative h-full cursor-pointer" data-track>
                <span class="absolute inset-y-2 rounded-[5px] transition-opacity ${on ? '' : 'opacity-35'}" data-band
                  style="left:${left}%;width:${width}%;background:${c.ev.colors.bg};box-shadow:inset 0 0 0 1px rgb(0 0 0 / .14)"
                  title="${name(c.ev)}: ${fmtShort(c.start)} – ${fmtShort(c.end)}"></span>
              </div>
            </div>`;
          })
          .join('')}
      </div>
      <div class="mt-3 grid items-center" style="grid-template-columns:${LABEL} 1fr">
        <span class="text-xs font-semibold text-mute">${y}</span>
        <input type="range" class="day-range w-full cursor-ew-resize" id="day" min="0" max="${total - 1}" value="${state.day}" aria-label="Day of the year">
      </div>`;

    // ikony se načítají až s kresbami akcí
    for (const c of cal) {
      SB.icon(c.id, c.start).then((svg) => {
        const slot = timeline.querySelector(`[data-icon="${c.id}"]`);
        if (slot) slot.innerHTML = svg;
      });
    }

    $('#day').addEventListener('input', (e) => { state.day = +e.target.value; syncDay(); });
    $$('[data-track]', timeline).forEach((tr) =>
      tr.addEventListener('click', (e) => {
        const r = tr.getBoundingClientRect();
        state.day = Math.max(0, Math.min(total - 1, Math.floor(((e.clientX - r.left) / r.width) * total)));
        syncDay();
      }),
    );
    $$('[data-include]', timeline).forEach((cb) =>
      cb.addEventListener('change', () => {
        cb.checked ? state.included.add(cb.dataset.include) : state.included.delete(cb.dataset.include);
        cb.closest('[data-row]').querySelector('[data-band]').classList.toggle('opacity-35', !cb.checked);
        syncDay();
        heroCode();
      }),
    );
    $('#year-label').textContent = y;
    syncDay();
  }

  function syncDay() {
    const total = daysIn(state.year);
    state.day = Math.min(state.day, total - 1);
    const date = dateOf();
    $('#marker').style.left = `${((state.day + 0.5) / total) * 100}%`;
    $('#day').value = state.day;
    $('#day').setAttribute('aria-valuetext', fmt(date, { day: 'numeric', month: 'long' }));
    $('#day-label').textContent = fmt(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    const ids = SB.events.filter((e) => state.included.has(e.id)).map((e) => e.id);
    const active = ids.length ? SB.active(date, ids)[0] : null;
    const ev = active && SB.events.find((e) => e.id === active.id);
    $('#day-status').textContent = ev ? `${t('shows')}: ${name(ev)}` : t('none');
    $$('[data-row]', timeline).forEach((row) => {
      const on = ev && row.dataset.row === ev.id;
      row.querySelector('[data-name]').classList.toggle('font-bold', !!on);
      row.querySelector('[data-band]').style.outline = on ? '2px solid #1c2024' : '';
      row.querySelector('[data-band]').style.outlineOffset = on ? '1px' : '';
    });

    live.setAttribute('events', ids.join(',') || 'none');
    live.setAttribute('date', iso(date));
  }

  $('#year-prev').addEventListener('click', () => { state.year--; buildTimeline(); });
  $('#year-next').addEventListener('click', () => { state.year++; buildTimeline(); });
  $('#today').addEventListener('click', () => {
    state.year = today.getFullYear();
    state.day = dayOfYear(today);
    buildTimeline();
  });

  // ---------- galerie ----------
  function sampleAttrs(id, forCode = false) {
    const s = SAMPLE[id] || {};
    const a = { event: id, href: forCode ? '/akce' : '#configure' };
    for (const [k, v] of Object.entries(s)) a[k] = val(v);
    return a;
  }
  const attrString = (a) => Object.entries(a).map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`).join(' ');

  function buildGallery() {
    const y = today.getFullYear();
    const cal = Object.fromEntries(SB.calendar(y, SB.events.map((e) => e.id)).map((c) => [c.id, c]));
    const v = state.variant;
    const card = ['card', 'pill', 'banner'].includes(v);
    const list = $('#gallery-list');
    list.className = {
      card: 'mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3',
      pill: 'mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2',
      banner: 'mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2',
    }[v] || 'mt-8';

    list.innerHTML = SB.events
      .map((ev) => {
        const c = cal[ev.id];
        const kind = ev.manual ? t('kindManual') : ev.auto === false ? t('kindOpt') : t('kindAuto');
        const when = c ? `${fmtShort(c.start)} – ${fmtShort(c.end)}` : '';
        const a = sampleAttrs(ev.id);
        if (c) a.date = iso(new Date(c.start.getTime() + 864e5 * Math.min(1, Math.round((c.end - c.start) / 864e5))));
        if (ev.id === 'flash-sale') a.until = iso(today) + 'T' + String(Math.min(23, today.getHours() + 3)).padStart(2, '0') + ':45';
        a.dismissible = 'false';
        if (v !== 'bar') a.variant = v;
        if (card) a.position = 'inline';
        return `<article class="${card ? 'grid content-start gap-3' : 'border-t border-line py-5'}">
          <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 ${card ? '' : 'mb-3'}">
            <h3 class="font-bold">${name(ev)}</h3>
            <span class="text-sm text-mute">${when}${when ? ', ' : ''}${kind}</span>
            <span class="${card ? 'w-full' : 'w-full sm:ml-auto sm:w-auto'} flex gap-3 text-sm">
              <button type="button" class="cursor-pointer font-semibold underline decoration-line underline-offset-4 hover:decoration-ink" data-copy-tag="${ev.id}">${t('copyTag')}</button>
              <button type="button" class="cursor-pointer font-semibold underline decoration-line underline-offset-4 hover:decoration-ink" data-copy-tw="${ev.id}">${t('copyTw')}</button>
            </span>
          </div>
          <sale-bar ${attrString(a)}></sale-bar>
        </article>`;
      })
      .join('');
  }

  $('#gallery-list').addEventListener('click', (e) => {
    const tag = e.target.closest('[data-copy-tag]');
    const tw = e.target.closest('[data-copy-tw]');
    const look = state.variant === 'bar' ? {} : { variant: state.variant };
    if (tag) copy(`<sale-bar ${attrString({ ...sampleAttrs(tag.dataset.copyTag, true), ...look })}></sale-bar>`, tag);
    if (tw) {
      const a = sampleAttrs(tw.dataset.copyTw, true);
      SB.toHTML({ ...a, lang, variant: state.variant }).then((html) => copy(html, tw));
    }
  });

  $$('[data-variant]').forEach((b) =>
    b.addEventListener('click', () => {
      state.variant = b.dataset.variant;
      $$('[data-variant]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      buildGallery();
    }),
  );

  // ---------- konfigurátor ----------
  const form = $('#config');
  let tab = 'tag';

  function buildConfigSelect() {
    const sel = form.event;
    const cur = sel.value;
    sel.innerHTML = SB.events.map((e) => `<option value="${e.id}">${name(e)}</option>`).join('');
    sel.value = cur || (SB.active(today)[0]?.id ?? 'vanoce');
  }

  function configAttrs() {
    const f = new FormData(form);
    const a = { event: f.get('event') };
    for (const k of ['heading', 'text', 'discount', 'code', 'cta', 'href']) {
      const v = String(f.get(k) || '').trim();
      if (v) a[k] = k === 'code' ? v.toUpperCase() : v;
    }
    const until = f.get('until');
    if (until) a.until = until;
    if (f.get('countdown')) a.countdown = f.get('countdown');
    if (f.get('variant') !== 'bar') a.variant = f.get('variant');
    if (!f.get('effects')) a.effects = 'off';
    return a;
  }

  let configTicket = 0;
  function syncConfig() {
    const a = configAttrs();
    const preview = $('#config-preview');
    const el = document.createElement('sale-bar');
    const floating = ['card', 'pill', 'banner'].includes(a.variant);
    for (const [k, v] of Object.entries({ ...a, dismissible: 'false', ...(floating ? { position: 'inline' } : {}) })) el.setAttribute(k, v);
    const pad = { card: 'place-items-center p-8', pill: 'place-items-center p-8', banner: 'content-center p-5' }[a.variant] || 'content-start';
    preview.className = `grid min-h-40 overflow-hidden rounded-2xl border border-line bg-[repeating-linear-gradient(135deg,#fff_0_10px,#f6f7f5_10px_20px)] ${pad}`;
    preview.replaceChildren(el);

    const code = $('#config-code');
    if (tab === 'tag') {
      code.parentElement.classList.remove('whitespace-pre-wrap', 'break-all');
      code.textContent = `<script src="${CDN}" defer></script>\n<sale-bar ${attrString(a)}></sale-bar>`;
    } else {
      code.parentElement.classList.add('whitespace-pre-wrap', 'break-all');
      const ticket = ++configTicket;
      SB.toHTML({ ...a, title: a.heading, lang }).then((html) => {
        if (ticket === configTicket) code.textContent = html;
      });
    }
    $('#tailwind-note').classList.toggle('hidden', tab !== 'tailwind');
  }

  form.addEventListener('input', syncConfig);
  form.addEventListener('submit', (e) => e.preventDefault());
  $$('[data-tab]').forEach((b) =>
    b.addEventListener('click', () => {
      tab = b.dataset.tab;
      $$('[data-tab]').forEach((x) => x.setAttribute('aria-selected', x === b));
      syncConfig();
    }),
  );

  // ---------- jazyk ----------
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l));
    document.title = l === 'cs' ? 'sale-bar: sezónní akční lišty pro každý web' : 'sale-bar: seasonal sale bars for any website';
    heroCode();
    buildTimeline();
    buildGallery();
    buildConfigSelect();
    syncConfig();
    live.update?.();
  }
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  $$('[data-variant]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.variant === state.variant));
  $$('[data-tab]').forEach((x) => x.setAttribute('aria-selected', x.dataset.tab === tab));
  setLang(lang);
})();
