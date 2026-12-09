// Typy pro sale-bar. Importem se zaregistruje <sale-bar> a vznikne window.SaleBar.

export type EventId =
  | 'novy-rok' | 'zimni-vyprodej' | 'valentyn' | 'mdz' | 'jaro' | 'velikonoce' | 'carodejnice'
  | 'den-matek' | 'den-deti' | 'den-otcu' | 'leto' | 'skola' | 'podzim' | 'halloween'
  | 'singles-day' | 'svaty-martin' | 'black-friday' | 'cyber-monday' | 'advent' | 'mikulas'
  | 'doruceni-do-vanoc' | 'vanoce' | 'povanocni' | 'silvestr'
  | 'cinsky-novy-rok' | 'masopust' | 'sv-patrik' | 'den-ucitelu' | 'april' | 'den-zeme'
  | 'den-piva' | 'den-zvirat' | 'giving-tuesday'
  | 'vyprodej' | 'doprava-zdarma' | 'flash-sale' | 'vyroci'
  | 'novinky' | 'darkove-poukazy' | 'otevreni' | 'soutez';

export type Variant = 'bar' | 'strip' | 'ticker' | 'banner' | 'card' | 'pill';

export type Lang = 'cs' | 'en';

export interface Localized {
  cs: string;
  en: string;
}

export interface EventColors {
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  accentFg: string;
  badge: string;
  badgeFg: string;
  scene: string;
}

/** Your own settings for one event (JSON inside the tag or SaleBar.configure). */
export interface EventSettings {
  heading?: string;
  text?: string;
  cta?: string;
  href?: string;
  code?: string;
  discount?: string;
  /** "2026-11-20", "11-20" (every year) or "2026-11-20T09:00" */
  from?: string;
  until?: string;
  countdown?: 'auto' | 'on' | 'off';
  colors?: Partial<EventColors>;
  /** Leave the event out of event="auto". */
  disabled?: boolean;
}

export interface SaleEvent {
  id: EventId;
  name: Localized;
  title: Localized;
  text: Localized;
  cta?: Localized;
  countdownLabel?: Localized;
  countdown?: 'on';
  /** false: shown in auto mode only when listed in `events` or configured */
  auto?: boolean;
  /** true: no dates of its own */
  manual?: boolean;
  priority?: number;
  /** null when the event has no date that year */
  range?: (year: number) => [Date, Date] | null;
  colors: EventColors;
  titleClass?: string;
  particles: { type: string; colors: string[] } | null;
}

export interface ActiveEvent {
  id: EventId;
  start: Date;
  end: Date;
}

export interface CalendarEntry {
  id: EventId;
  ev: SaleEvent;
  start: Date;
  end: Date;
  auto: boolean;
}

export interface ToHTMLOptions extends Omit<EventSettings, 'heading' | 'colors' | 'disabled'> {
  event: EventId;
  lang?: Lang;
  variant?: Variant;
  title?: string;
  effects?: 'off';
  now?: Date;
}

export interface SaleBarConfig {
  lang?: Lang;
  /** Folder that contains art/<event>.js. Defaults to the folder of sale-bar.js. */
  artBase?: string;
  events?: Partial<Record<EventId, EventSettings>>;
}

export declare class SaleBarElement extends HTMLElement {
  /** Re-evaluate the date and render again. */
  update(): void;
  /** Close the bar and remember it for this event. */
  close(): void;
  /** The current time, or the day set with the date attribute. */
  now(): Date;
}

export interface SaleBarAPI {
  version: string;
  events: SaleEvent[];
  configure(config: SaleBarConfig): SaleBarConfig;
  /** Events valid on the given day, best match first. */
  active(date?: Date, ids?: EventId[]): ActiveEvent[];
  calendar(year: number, ids?: EventId[]): CalendarEntry[];
  /** Plain HTML with Tailwind CSS v4 classes (no countdown, no close button). Loads the event's art first. */
  toHTML(options: ToHTMLOptions): Promise<string>;
  /** The event's icon as an <svg> string. Loads the event's art first. */
  icon(id: EventId, date?: Date): Promise<string>;
  /** Load the art ahead of time. Without arguments, for every event. */
  loadArt(ids?: EventId | EventId[]): Promise<unknown[]>;
  dates: Record<string, (...args: any[]) => any>;
}

export declare const SaleBar: SaleBarAPI;
export declare const EVENTS: SaleEvent[];
export declare function configure(config: SaleBarConfig): SaleBarConfig;
export declare function toHTML(options: ToHTMLOptions): Promise<string>;
export default SaleBar;

type SaleBarEvent<T> = CustomEvent<T & { event: EventId }>;

/** Events fired by <sale-bar>. They bubble up to document and window. */
export interface SaleBarEventMap {
  'sale-bar:show': SaleBarEvent<{}>;
  'sale-bar:click': SaleBarEvent<{ href: string }>;
  'sale-bar:copy': SaleBarEvent<{ code: string }>;
  'sale-bar:close': SaleBarEvent<{}>;
}

declare global {
  interface Window {
    SaleBar: SaleBarAPI;
  }
  interface HTMLElementTagNameMap {
    'sale-bar': SaleBarElement;
  }
  interface HTMLElementEventMap extends SaleBarEventMap {}
  interface DocumentEventMap extends SaleBarEventMap {}
  interface WindowEventMap extends SaleBarEventMap {}
}
