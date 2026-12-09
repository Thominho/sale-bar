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

function art(part, cls, reduced) {
  if (!part || !part.svg) return '';
  return `<svg class="${cls}" viewBox="0 0 ${part.w} ${part.h}" width="${part.w}" height="${part.h}" aria-hidden="true" focusable="false">${
    reduced ? stripMotion(part.svg) : part.svg
  }</svg>`;
}

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current';

function badge(m) {
  return m.discount
    ? ` <span class="ml-0.5 inline-block rounded-[0.3em] bg-(--sb-badge) px-[0.4em] py-[0.2em] align-[0.08em] text-[0.875em] leading-none font-bold whitespace-nowrap text-(--sb-badge-fg) tabular-nums">${esc(m.discount)}</span>`
    : '';
}

function codeChip(m, interactive) {
  if (!m.code) return '';
  const inner = `<span class="text-(--sb-muted)">${esc(m.labels.code)}</span><span data-code-label class="font-bold tracking-wider">${esc(m.code)}</span>`;
  const cls = 'inline-flex items-center gap-1.5 rounded-md border border-dashed border-current/50 px-2 py-[0.3rem] text-[0.8125rem] leading-none whitespace-nowrap';
  if (!interactive) return `<span class="${cls} select-all">${inner}</span>`;
  return `<button type="button" data-copy="${esc(m.code)}" class="${cls} cursor-copy transition-colors hover:border-current hover:bg-current/10 ${FOCUS}" aria-label="${esc(m.labels.code)} ${esc(m.code)}">${inner}<svg class="size-3 opacity-70" viewBox="0 0 12 12" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8.5 1.5h-6a1 1 0 0 0-1 1v6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></button>`;
}

function countdown(m, interactive) {
  if (!m.showCountdown || !interactive) return '';
  return `<span class="text-[0.8125rem] whitespace-nowrap text-(--sb-muted)">${esc(m.countdownLabel)} <span data-countdown class="font-semibold text-(--sb-fg) tabular-nums">${esc(m.remainingText)}</span></span>`;
}

function cta(m, cls) {
  if (!m.href) return '';
  return `<a href="${esc(safeHref(m.href))}" data-cta class="${cls} bg-(--sb-accent) font-semibold whitespace-nowrap text-(--sb-accent-fg) no-underline transition-[filter] hover:brightness-110 ${FOCUS}">${esc(m.cta)}</a>`;
}

const closeIcon = '<svg class="size-4" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>';

export function renderBar(m, { interactive = true, reduced = false } = {}) {
  const a = m.art || {};
  const fx = m.particles && !reduced ? particles(m.particles.type, m.particles.colors, { seed: m.id }) : '';
  const actions = codeChip(m, interactive) + countdown(m, interactive) + cta(m, 'inline-flex items-center rounded-full px-4 py-1.5 text-sm');
  return `<div part="bar" role="region" aria-label="${esc(m.labels.region)}: ${esc(m.title)}" class="@container relative isolate overflow-hidden bg-(--sb-bg) text-(--sb-fg)" style="${vars(m.colors)}">${fx}<div class="mx-auto flex min-h-14 max-w-[var(--sale-bar-max-width,80rem)] items-stretch gap-x-3 pr-1.5 pl-3 @3xl:gap-x-5 @3xl:pl-2">${
    art(a.left, 'hidden shrink-0 self-end @3xl:block', reduced)
  }${art(a.icon, 'size-9 shrink-0 self-center @3xl:hidden', reduced)}<div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-5 gap-y-2 py-2.5"><p class="m-0 min-w-0 flex-[1_1_14rem] text-[0.9375rem] leading-snug text-pretty"><strong class="font-bold ${m.titleClass}">${esc(m.title)}</strong>${badge(m)}${
    m.text ? `<span class="block text-[0.8125rem] text-(--sb-muted) @2xl:inline @2xl:text-[length:inherit]"><span class="@max-2xl:hidden"> </span>${esc(m.text)}</span>` : ''
  }</p>${actions ? `<div class="flex flex-wrap items-center gap-x-4 gap-y-2">${actions}</div>` : ''}</div>${
    art(a.right, 'hidden shrink-0 self-start @5xl:block', reduced)
  }${
    interactive && m.dismissible
      ? `<button type="button" data-close aria-label="${esc(m.labels.close)}" class="grid size-9 shrink-0 cursor-pointer place-items-center self-center rounded-full text-current/70 transition-colors hover:bg-current/10 hover:text-current ${FOCUS}">${closeIcon}</button>`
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

export const render = (m, opts) => (m.variant === 'card' ? renderCard(m, opts) : renderBar(m, opts));
