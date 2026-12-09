import { c, path, stroke, line, rect, g, at, star, swing } from './_shapes.js';

const P = {
  red: '#E4002B', redS: '#B80022', white: '#FFFFFF', whiteS: '#E6E6E6',
  dark: '#3A3A3A', darkS: '#262626', ink: '#1A1A1A', hole: '#FFE14D', string: '#1A1A1A',
};

// Znak % pro šířku 12 (od x, y)
const percent = (x, y, s = 1, col = P.white) =>
  at(x, y, s,
    stroke('M10 1 L2 13', col, 1.7) +
    c(2.6, 2.6, 2, 'none', ` stroke="${col}" stroke-width="1.5"`) +
    c(9.4, 11.4, 2, 'none', ` stroke="${col}" stroke-width="1.5"`));

// Cenovka 18×26, dírka v (9, 6)
export function tag() {
  return (
    path('M9 0 L17 6 V24 Q17 26 15 26 H3 Q1 26 1 24 V6Z', P.red) +
    path('M9 0 L17 6 V24 Q17 26 15 26 H9Z', P.redS) +
    c(9, 6, 1.7, P.hole) +
    percent(3, 10.5, 1)
  );
}

// Zavěšená cenovka: x, délka provázku, natočení
function hangingTag(x, len, rot = 0, s = 1, sw = 0) {
  const content =
    line(x, 0, x, len, P.string, 0.9, ' opacity=".55"') +
    g(`rotate(${rot} ${x} ${len})`, at(x - 9 * s, len - 6 * s, s, tag()));
  return sw ? g('', content + swing(x, 0, sw, 3.8)) : content;
}

// Megafon 40×26 namířený doprava
export function megaphone() {
  return (
    rect(11, 15, 5, 11, P.ink, 1.5) +
    path('M4 9 L26 2 V24 L4 17Z', P.white) +
    path('M4 13 H26 V24 L4 17Z', P.whiteS) +
    rect(0.5, 8, 5, 10, P.red, 1.5) +
    path('M24 1.5 Q29 1.5 29 13 Q29 24.5 24 24.5Z', P.red) +
    path('M26 13 H29 Q29 24.5 24 24.5 V13Z', P.redS) +
    stroke('M33 8 Q35.5 13 33 18 M36.6 4.6 Q40.6 13 36.6 21.4', P.ink, 1.6, ' opacity=".75"')
  );
}

// Taška 22×28 s procenty
export function bag() {
  return (
    stroke('M6.5 9 Q6.5 1 11 1 Q15.5 1 15.5 9', P.ink, 1.7) +
    path('M1 8 H21 L22 28 H0Z', P.dark) +
    path('M13 8 H21 L22 28 H13Z', P.darkS) +
    percent(5, 12, 1, P.hole)
  );
}

// Nálepka – hvězdice s procenty
const sticker = (cx, cy, R) =>
  star(cx, cy, R, R * 0.84, P.red, 14, -90) +
  path(`M${cx} ${cy - R * 0.84} A${R * 0.84} ${R * 0.84} 0 0 1 ${cx} ${cy + R * 0.84}Z`, P.redS, ' opacity=".55"') +
  percent(cx - R * 0.42, cy - R * 0.52, R / 11.5);

export default {
  icon: { w: 48, h: 48, svg: at(10, 4, 1.5, tag()) },
  left: {
    w: 106, h: 56,
    svg: at(2, 24.8, 1.2, megaphone()) + at(55, 23.8, 1.15, bag()) + sticker(93, 41, 11),
  },
  right: { w: 64, h: 56, svg: hangingTag(18, 10, -8, 1, 4) + hangingTag(45, 4, 10) },
  card: {
    w: 320, h: 128,
    svg:
      sticker(70, 64, 40) +
      at(122, 81, 1.8, megaphone()) +
      at(204, 74.8, 1.9, bag()) +
      hangingTag(232, 14, -6, 1.3, 3) +
      hangingTag(262, 4, 8, 1.3),
  },
};
