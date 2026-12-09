// Výpočty dat svátků a akcí. Vše v místním čase návštěvníka.

const DAY = 86400000;

export function d(year, month, day) {
  return new Date(year, month - 1, day);
}

export function addDays(date, days) {
  const r = new Date(date);
  r.setDate(r.getDate() + days);
  return r;
}

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function endOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}

// Velikonoční neděle (gregoriánský kalendář, algoritmus Meeus/Jones/Butcher).
export function easterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const dd = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - dd - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return d(year, month, day);
}

// n-tý výskyt dne v týdnu v měsíci (weekday: 0 = neděle … 6 = sobota).
export function nthWeekday(year, month, weekday, n) {
  const first = d(year, month, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  return d(year, month, 1 + offset + (n - 1) * 7);
}

// Black Friday: pátek po čtvrtém čtvrtku v listopadu.
export function blackFriday(year) {
  return addDays(nthWeekday(year, 11, 4, 4), 1);
}

// První neděle adventní: čtvrtá neděle před 25. prosincem.
export function firstAdvent(year) {
  const christmas = d(year, 12, 25);
  const lastSunday = addDays(christmas, -(christmas.getDay() || 7));
  return addDays(lastSunday, -21);
}

// Kolikátá adventní neděle už byla (0–4).
export function adventWeek(date) {
  const first = firstAdvent(date.getFullYear());
  if (date < first) return 0;
  return Math.min(4, Math.floor((startOfDay(date) - first) / (7 * DAY)) + 1);
}

// Den matek: druhá květnová neděle. Den otců: třetí červnová neděle.
export const mothersDay = (year) => nthWeekday(year, 5, 0, 2);
export const fathersDay = (year) => nthWeekday(year, 6, 0, 3);

// Čínský (lunární) nový rok – astronomický výpočet je složitý, proto tabulka.
const LUNAR = {
  2025: [1, 29], 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3],
  2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19], 2035: [2, 8], 2036: [1, 28],
};
export function lunarNewYear(year) {
  const v = LUNAR[year];
  return v ? d(year, v[0], v[1]) : null;
}

export function lastDayOfMonth(year, month) {
  return new Date(year, month, 0);
}

// Datum z atributu: "2026-12-24", "2026-12-24T18:00", "12-24" (letošní rok) nebo "24. 12."
export function parseDate(value, year, end = false) {
  if (!value) return null;
  if (value instanceof Date) return value;
  const s = String(value).trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?$/);
  if (m) {
    if (m[4] != null) return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
    const date = d(+m[1], +m[2], +m[3]);
    return end ? endOfDay(date) : date;
  }
  m = s.match(/^(\d{1,2})-(\d{1,2})$/);
  if (m) {
    const date = d(year, +m[1], +m[2]);
    return end ? endOfDay(date) : date;
  }
  m = s.match(/^(\d{1,2})\.\s*(\d{1,2})\.?(?:\s*(\d{4}))?$/);
  if (m) {
    const date = d(m[3] ? +m[3] : year, +m[2], +m[1]);
    return end ? endOfDay(date) : date;
  }
  const t = new Date(s);
  return isNaN(t) ? null : t;
}

export function formatDay(date, lang) {
  if (lang === 'cs') return `${date.getDate()}. ${date.getMonth() + 1}.`;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function formatRemaining(ms, lang) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, '0');
  const clock = `${pad(h)}:${pad(m)}:${pad(s)}`;
  if (!days) return clock;
  return `${days} ${lang === 'cs' ? 'd' : 'd'} ${clock}`;
}
