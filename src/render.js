// Vykreslení lišty a karty do HTML s třídami Tailwindu.
// Stejný výstup se používá uvnitř komponenty i jako statické HTML pro weby s Tailwindem v4.
import { particles } from './particles.js';

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const safeHref = (href) => (/^\s*(javascript|data|vbscript):/i.test(href) ? '#' : href);

const stripMotion = (svg) => svg.replace(/<animate[^>]*\/>/g, '');

function vars(c) {
  return [
    ['bg', c.bg], ['fg', c.fg], ['muted', c.muted], ['accent', c.accent], ['accent-fg', c.accentFg],
    ['badge', c.badge], ['badge-fg', c.badgeFg], ['scene', c.scene || c.bg],
  ].map(([k, v]) => `--sb-${k}:${v}`).join(';');
}

function art(part, cls, reduced, attrs = '') {
  if (!part || !part.svg) return '';
  return `<svg${attrs ? ` ${attrs}` : ''} class="${cls}" viewBox="0 0 ${part.w} ${part.h}" width="${part.w}" height="${part.h}" aria-hidden="true" focusable="false">${
    reduced ? stripMotion(part.svg) : part.svg
  }</svg>`;
}

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current';

function badge(m) {
  return m.discount
    ? ` <span class="ml-0.5 inline-block rounded-[0.3em] bg-(--sb-badge) px-[0.4em] py-[0.2em] align-[0.08em] text-[0.875em] leading-none font-bold whitespace-nowrap text-(--sb-badge-fg) tabular-nums">${esc(m.discount)}</span>`
    : '';
}

function codeChip(m, interactive, size = 'gap-1.5 px-2 py-[0.3rem] text-[0.8125rem]', extra = '') {
  if (!m.code) return '';
  const inner = `<span class="text-(--sb-muted)">${esc(m.labels.code)}</span><span data-code-label class="font-bold tracking-wider text-(--sb-fg)">${esc(m.code)}</span>`;
  const cls = `inline-flex items-center rounded-md border border-dashed border-current/50 leading-none whitespace-nowrap ${size} ${extra}`;
  if (!interactive) return `<span class="${cls} select-all">${inner}</span>`;
  return `<button type="button" data-copy="${esc(m.code)}" class="${cls} cursor-copy transition-colors hover:border-current hover:bg-current/10 ${FOCUS}" aria-label="${esc(m.labels.code)} ${esc(m.code)}">${inner}<svg class="size-3 opacity-70" viewBox="0 0 12 12" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8.5 1.5h-6a1 1 0 0 0-1 1v6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></button>`;
}

function countdown(m, interactive, extra = '') {
  if (!m.showCountdown || !interactive) return '';
  return `<span class="text-[0.8125rem] whitespace-nowrap text-(--sb-muted) ${extra}">${esc(m.countdownLabel)} <span data-countdown class="font-semibold text-(--sb-fg) tabular-nums">${esc(m.remainingText)}</span></span>`;
}

function cta(m, cls) {
  if (!m.href) return '';
  return `<a href="${esc(safeHref(m.href))}" data-cta class="${cls} bg-(--sb-accent) font-semibold whitespace-nowrap text-(--sb-accent-fg) no-underline transition-[filter] hover:brightness-110 ${FOCUS}">${esc(m.cta)}</a>`;
}

// Na mobilu je odkazem celá lišta, tlačítko by jen bralo místo. Kód a křížek leží nad touto plochou.
function tapArea(m, cls) {
  if (!m.href) return '';
  return `<a href="${esc(safeHref(m.href))}" data-cta class="absolute inset-0 rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current ${cls}"><span class="sr-only">${esc(m.cta)}</span></a>`;
}

const closeIcon = '<svg class="size-4" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>';

export function renderBar(m, { interactive = true, reduced = false } = {}) {
  const a = m.art || {};
  const fx = m.particles && !reduced ? particles(m.particles.type, m.particles.colors, { seed: m.id }) : '';
  // Vždy nejvýš dva řádky. Široká lišta má kód, odpočet a tlačítko vpravo (podle místa).
  // Úzká má nahoře nadpis a vedle něj kód, pokud se vejde, pod tím text. Když se kód
  // k nadpisu nevejde, spadne na druhý řádek a text se schová: odstavec má výšku dvou řádků.
  // Než k tomu dojde, ustoupí křížek a pak obrázek vlevo (_fit v element.js).
  const actions = codeChip(m, interactive, undefined, '@max-3xl:hidden') + countdown(m, interactive, '@max-6xl:hidden') + cta(m, 'inline-flex items-center rounded-full px-4 py-1.5 text-sm');
  const code = m.code ? ` ${codeChip(m, interactive, 'gap-1 px-1.5 py-[0.2rem] text-[0.75rem]', 'relative shrink-0 @3xl:hidden')}` : '';
  const text = m.text ? ` <span class="max-w-full basis-full truncate text-[0.8125rem] text-(--sb-muted) @2xl:basis-auto @2xl:text-[length:inherit]">${esc(m.text)}</span>` : '';
  return `<div part="bar" role="region" aria-label="${esc(m.labels.region)}: ${esc(m.title)}" class="@container relative isolate overflow-hidden bg-(--sb-bg) text-(--sb-fg)" style="${vars(m.colors)}">${fx}${tapArea(m, '@2xl:hidden')}<div class="mx-auto flex min-h-14 max-w-[var(--sale-bar-max-width,80rem)] items-stretch gap-x-3 pr-1.5 pl-3 @3xl:gap-x-5 @3xl:pl-2">${
    art(a.left, 'hidden shrink-0 self-end @3xl:block', reduced)
  }${art(a.icon, 'size-9 shrink-0 self-center @3xl:hidden', reduced, 'data-icon')}<div class="flex min-w-0 flex-1 items-center gap-x-5 py-2.5"><p class="m-0 flex max-h-[2.75rem] min-w-0 flex-1 flex-wrap items-center gap-x-2 overflow-hidden text-[0.9375rem] leading-[1.375rem] @2xl:gap-x-[0.3em]"><span class="max-w-full truncate"><strong class="font-bold ${m.titleClass}">${esc(m.title)}</strong>${badge(m)}</span>${code}${text}</p>${actions ? `<div class="flex shrink-0 items-center gap-x-4 @max-2xl:hidden">${actions}</div>` : ''}</div>${
    art(a.right, 'hidden shrink-0 self-start @5xl:block', reduced)
  }${
    interactive && m.dismissible
      ? `<button type="button" data-close aria-label="${esc(m.labels.close)}" class="relative grid size-9 shrink-0 cursor-pointer place-items-center self-center rounded-full text-current/70 transition-colors hover:bg-current/10 hover:text-current ${FOCUS}">${closeIcon}</button>`
      : ''
  }</div></div>`;
}

export function renderCard(m, { interactive = true, reduced = false } = {}) {
  const a = m.art || {};
  const fx = m.particles && !reduced ? particles(m.particles.type, m.particles.colors, { w: 320, h: 128, seed: m.id }) : '';
  const row = codeChip(m, interactive) + countdown(m, interactive);
  return `<div part="card" role="region" aria-label="${esc(m.labels.region)}: ${esc(m.title)}" class="relative w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl transition-[opacity,translate] duration-300 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none bg-(--sb-bg) text-(--sb-fg) shadow-[0_18px_50px_-20px_rgb(0_0_0/0.55)]" style="${vars(m.colors)}"><div class="relative isolate h-32 overflow-hidden bg-(--sb-scene)">${fx}${
    a.card ? `<svg class="absolute inset-0 size-full" viewBox="0 0 ${a.card.w} ${a.card.h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${reduced ? stripMotion(a.card.svg) : a.card.svg}</svg>` : ''
  }</div><div class="px-5 pt-4 pb-5"><p class="m-0 text-xl leading-tight font-bold text-balance ${m.titleClass}">${esc(m.title)}${badge(m)}</p>${
    m.text ? `<p class="m-0 mt-1.5 text-sm leading-snug text-pretty text-(--sb-muted)">${esc(m.text)}</p>` : ''
  }${row ? `<div class="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">${row}</div>` : ''}${
    cta(m, 'mt-4 flex w-full justify-center rounded-full px-4 py-2.5 text-[0.9375rem]')
  }</div>${
    interactive && m.dismissible
      ? `<button type="button" data-close aria-label="${esc(m.labels.close)}" class="absolute top-2.5 right-2.5 grid size-8 cursor-pointer place-items-center rounded-full bg-(--sb-bg)/85 text-(--sb-fg) transition-colors hover:bg-(--sb-bg) ${FOCUS}">${closeIcon}</button>`
      : ''
  }</div>`;
}

const closeBtn = (m, cls) =>
  `<button type="button" data-close aria-label="${esc(m.labels.close)}" class="grid shrink-0 cursor-pointer place-items-center rounded-full transition-colors ${cls} ${FOCUS}">${closeIcon}</button>`;

const region = (m, part, cls, extra = '') =>
  `part="${part}" role="region" aria-label="${esc(m.labels.region)}: ${esc(m.title)}" class="${cls}" style="${vars(m.colors)}${extra}"`;

const iconSvg = (m, cls, reduced) => art(m.art?.icon, cls, reduced);

// Tenký proužek: jeden řádek textu uprostřed, bez kreseb.
export function renderStrip(m, { interactive = true } = {}) {
  const close = interactive && m.dismissible;
  const text = m.text ? `<span class="min-w-0 truncate text-(--sb-muted)">${esc(m.text)}</span>` : '';
  const code = (cls) => m.code
    ? `<span class="relative shrink-0 whitespace-nowrap ${cls}">${esc(m.labels.code)} ${
      interactive
        ? `<button type="button" data-copy="${esc(m.code)}" class="cursor-copy rounded-sm border border-dashed border-current/50 px-1 leading-[1.125rem] font-bold tracking-wider transition-colors hover:border-current hover:bg-current/10 ${FOCUS}"><span data-code-label>${esc(m.code)}</span></button>`
        : `<span class="rounded-sm border border-dashed border-current/50 px-1 leading-[1.125rem] font-bold tracking-wider select-all">${esc(m.code)}</span>`
    }</span>`
    : '';
  const timer = m.showCountdown && interactive
    ? `<span class="shrink-0 whitespace-nowrap text-(--sb-muted) @max-3xl:hidden">${esc(m.countdownLabel)} <span data-countdown class="font-semibold text-(--sb-fg) tabular-nums">${esc(m.remainingText)}</span></span>`
    : '';
  const link = m.href
    ? `<a href="${esc(safeHref(m.href))}" data-cta class="shrink-0 font-semibold whitespace-nowrap text-current underline decoration-current/50 underline-offset-[0.2em] transition-colors hover:decoration-current @max-2xl:hidden ${FOCUS}">${esc(m.cta)}</a>`
    : '';
  // Nejvýš dva řádky: nadpis, pod ním zbytek. Když se nevejde, zkrátí se text, ne kód ani odkaz.
  // Na mobilu je kód vedle nadpisu, pokud se vejde; jinak spadne pod něj a text se schová.
  const second = [text, code('@max-2xl:hidden'), timer, link].filter(Boolean).join(' ');
  return `<div ${region(m, 'strip', '@container relative bg-(--sb-bg) py-2 text-(--sb-fg)')}>${tapArea(m, '@2xl:hidden')}<p class="m-0 mx-auto flex max-h-[2.5rem] max-w-[var(--sale-bar-max-width,80rem)] flex-wrap items-center justify-center gap-x-2 overflow-hidden px-10 text-center text-[0.8125rem] leading-[1.25rem] @2xl:gap-x-[0.3em]"><span class="max-w-full truncate"><strong class="font-bold ${m.titleClass}">${esc(m.title)}</strong>${badge(m)}</span>${
    m.code ? ` ${code('@2xl:hidden')}` : ''
  }${
    second ? ` <span class="flex min-w-0 max-w-full items-center justify-center gap-x-[0.3em] @max-2xl:basis-full">${second}</span>` : ''
  }</p>${close ? closeBtn(m, 'absolute top-1/2 right-1.5 size-7 -translate-y-1/2 text-current/70 hover:bg-current/10 hover:text-current') : ''}</div>`;
}

// Běžící text: zpráva se opakuje a pomalu jede zprava doleva. Najetím myší se zastaví.
export function renderTicker(m, { interactive = true, reduced = false } = {}) {
  const icon = iconSvg(m, 'size-6 shrink-0', true);
  const item = (hidden) => `<span class="flex items-center gap-2.5 px-6 whitespace-nowrap"${hidden ? ' aria-hidden="true"' : ''}>${icon}<span><strong class="font-bold ${m.titleClass}">${esc(m.title)}</strong>${badge(m)}${
    m.text ? ` <span class="text-(--sb-muted)">${esc(m.text)}</span>` : ''
  }${m.code ? ` <span class="text-(--sb-muted)">${esc(m.labels.code)}</span> <span class="font-bold tracking-wider">${esc(m.code)}</span>` : ''}</span></span>`;
  // Jedna skupina musí být širší než lišta: odhad ≈ 6,5 px na znak, cíl 4000 px (ultraširoké monitory).
  // Komponenta po vykreslení šířku změří a případně doplní další opakování.
  const chars = (m.title + m.text + m.code + m.discount).length;
  const itemW = chars * 6.5 + 80;
  const repeat = reduced ? 1 : Math.min(24, Math.max(2, Math.ceil(4000 / itemW)));
  // čtečky obrazovky přečtou zprávu jen jednou
  const group = (hidden) => `<span class="flex shrink-0 items-center"${hidden ? ' aria-hidden="true"' : ''}>${hidden ? item(true).repeat(repeat) : item(false) + item(true).repeat(repeat - 1)}</span>`;
  const dur = Math.max(20, Math.round((repeat * itemW) / 45));
  const track = reduced
    ? `<div class="flex justify-center">${group(false)}</div>`
    : `<div data-track class="flex w-max animate-[sale-bar-marquee_var(--sb-dur)_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">${group(false)}${group(true)}</div>`;
  const actions = cta(m, 'inline-flex items-center rounded-full px-3.5 py-1 @max-md:hidden') +
    (interactive && m.dismissible ? closeBtn(m, 'relative z-[2] size-8 text-current/70 hover:bg-current/10 hover:text-current') : '');
  return `<div ${region(m, 'ticker', '@container group relative flex min-h-10 items-stretch overflow-hidden bg-(--sb-bg) text-[0.8125rem] leading-none text-(--sb-fg)', `;--sb-dur:${dur}s`)}><style>@keyframes sale-bar-marquee{to{translate:-50% 0}}</style>${tapArea(m, 'z-[1] @md:hidden')}<div class="flex w-0 min-w-0 flex-1 items-center overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_2.5rem,#000_calc(100%-2.5rem),transparent)]">${track}</div>${
    interactive && m.dismissible ? `<div class="flex shrink-0 items-center gap-1 pr-1.5 pl-2">${actions}</div>` : m.href ? `<div class="flex shrink-0 items-center gap-1 pr-1.5 pl-2 @max-md:hidden">${actions}</div>` : ''
  }</div>`;
}

// Velký banner do obsahu stránky: text vlevo, scéna vpravo (na úzkém místě nahoře).
export function renderBanner(m, { interactive = true, reduced = false } = {}) {
  const a = m.art || {};
  const fx = m.particles && !reduced ? particles(m.particles.type, m.particles.colors, { w: 448, h: 224, seed: m.id }) : '';
  const row = codeChip(m, interactive) + countdown(m, interactive);
  return `<div ${region(m, 'banner', '@container relative isolate overflow-hidden rounded-[var(--sale-bar-radius,1rem)] bg-(--sb-bg) text-(--sb-fg)')}><div class="grid @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @5xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"><div class="relative isolate aspect-[5/2] max-h-72 overflow-hidden bg-(--sb-scene) @3xl:order-2 @3xl:aspect-auto @3xl:max-h-none @3xl:min-h-52">${fx}${
    a.card ? `<svg class="absolute inset-0 size-full" viewBox="0 0 ${a.card.w} ${a.card.h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${reduced ? stripMotion(a.card.svg) : a.card.svg}</svg>` : ''
  }</div><div class="flex flex-col justify-center px-6 pt-5 pb-6 @3xl:order-1 @3xl:py-8 @3xl:pr-6 @3xl:pl-9"><p class="m-0 text-[length:clamp(1.5rem,3.6cqi,2.5rem)] leading-[1.05] font-bold tracking-tight text-balance ${m.titleClass}">${esc(m.title)}${badge(m)}</p>${
    m.text ? `<p class="m-0 mt-2.5 max-w-[42ch] text-[0.9375rem] leading-snug text-pretty text-(--sb-muted) @3xl:text-base">${esc(m.text)}</p>` : ''
  }${row ? `<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">${row}</div>` : ''}${
    cta(m, 'mt-5 inline-flex self-start rounded-full px-5 py-2.5 text-[0.9375rem]')
  }</div></div>${
    interactive && m.dismissible ? closeBtn(m, 'absolute top-3 right-3 size-8 bg-(--sb-bg)/85 text-(--sb-fg) hover:bg-(--sb-bg)') : ''
  }</div>`;
}

// Plovoucí pilulka: ikona, název s textem, tlačítko. Drží se dole uprostřed.
export function renderPill(m, { interactive = true, reduced = false } = {}) {
  return `<div ${region(m, 'pill', 'relative flex max-w-full items-center gap-3 rounded-full bg-(--sb-bg) py-1.5 pr-1.5 pl-1.5 text-(--sb-fg) shadow-[0_14px_40px_-14px_rgb(0_0_0/0.55)] transition-[opacity,translate] duration-300 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none')}>${tapArea(m, 'sm:hidden')}<span class="grid size-11 shrink-0 place-items-center rounded-full bg-(--sb-scene)">${iconSvg(m, 'size-9', reduced)}</span><p class="m-0 min-w-0 flex-1 pr-1 text-sm leading-tight"><span class="block truncate"><strong class="font-bold ${m.titleClass}">${esc(m.title)}</strong>${badge(m)}</span>${
    m.text ? `<span class="block truncate text-[0.8125rem] text-(--sb-muted)">${esc(m.text)}</span>` : ''
  }</p>${cta(m, 'inline-flex shrink-0 items-center rounded-full px-4 py-2 text-[0.8125rem] max-sm:hidden')}${
    interactive && m.dismissible ? closeBtn(m, 'relative size-8 text-current/70 hover:bg-current/10 hover:text-current') : ''
  }</div>`;
}

export const VARIANTS = ['bar', 'card', 'strip', 'ticker', 'banner', 'pill'];

const RENDER = { bar: renderBar, card: renderCard, strip: renderStrip, ticker: renderTicker, banner: renderBanner, pill: renderPill };

export const render = (m, opts) => (RENDER[m.variant] || renderBar)(m, opts);
