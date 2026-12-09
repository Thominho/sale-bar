import { c, el, rect, poly, path, line, stroke, g, at, star, swing } from './_shapes.js';

const P = {
  red: '#D6293E', redS: '#AE1F31', white: '#FFFFFF', whiteS: '#E3E9E6', ink: '#183A2E',
  green: '#2E7D5B', greenS: '#23624A', greenD: '#174A35', gold: '#E8B64C', goldS: '#C2902C',
  tissue: '#FFFFFF', tissueS: '#E6EEEA', tube: '#F2E6D0', string: '#6F8A7E',
};

// Znak % složený z tvarů; holeL/holeR = barva podkladu pod levým/pravým kroužkem
function percent(cx, cy, s, ink, holeL, holeR) {
  return (
    line(cx + 3.6 * s, cy - 6 * s, cx - 3.6 * s, cy + 6 * s, ink, 1.9 * s) +
    c(cx - 3.4 * s, cy - 4 * s, 2.5 * s, ink) + c(cx - 3.4 * s, cy - 4 * s, 1.1 * s, holeL) +
    c(cx + 3.4 * s, cy + 4 * s, 2.5 * s, ink) + c(cx + 3.4 * s, cy + 4 * s, 1.1 * s, holeR)
  );
}

// Cenovka 18×26, očko na (9; 6,5)
function tag(body, shade, ink) {
  return (
    path('M9 0.5 L17.5 7 L17.5 24.5 Q17.5 26 16 26 L2 26 Q0.5 26 0.5 24.5 L0.5 7Z', body) +
    path('M9 0.5 L17.5 7 L17.5 24.5 Q17.5 26 16 26 L9 26Z', shade) +
    c(9, 6.5, 1.9, P.white) + c(9, 6.5, 0.9, P.ink) +
    percent(9, 17, 0.95, ink, body, shade)
  );
}

// Zavěšená cenovka: x = provázek, len = délka provázku k očku, rot = náklon
function hangTag(x, len, rot, body, shade, ink, s = 1, sw = 0) {
  const ey = len;
  const content =
    line(x, 0, x, ey, P.string, 1) +
    g(`translate(${x - 9 * s} ${ey - 6.5 * s}) rotate(${rot} ${9 * s} ${6.5 * s}) scale(${s})`, tag(body, shade, ink));
  return sw ? g('', content + swing(x, 0, sw, 4)) : content;
}

// Otevřená krabice od dárku s víkem na zemi: 44×30, stojí na y = 30
function openBox() {
  return (
    poly('6,12 8,4 11,9 14,2 17,8 21,3 23,9 26,5 27,12', P.tissue) +
    poly('17,8 21,3 23,9 26,5 27,12 17,12', P.tissueS) +
    stroke('M15 11 Q12 4 17 3 Q21 2.5 19 7', P.gold, 1.4) +
    rect(3, 11, 24, 19, P.green) + rect(16, 11, 11, 19, P.greenS) +
    rect(3, 11, 24, 2.4, P.greenD) +
    rect(13.5, 13.4, 3, 16.6, P.gold) + rect(15, 13.4, 1.5, 16.6, P.goldS) +
    g('rotate(-10 43 30)', rect(28, 25.5, 15, 4.5, P.green, 0.8) + rect(36, 25.5, 7, 4.5, P.greenS) + rect(34, 25.5, 3, 4.5, P.gold))
  );
}

// Role balicího papíru: 46×12, leží na y = 12
function roll() {
  let dots = '';
  for (let i = 0; i < 7; i++) dots += star(4.5 + i * 5.6, 4, 1.7, 0.7, P.gold);
  for (let i = 0; i < 6; i++) dots += c(7.3 + i * 5.6, 9, 0.9, P.gold);
  return (
    rect(1, 1, 41, 11, P.red, 1) + rect(1, 7, 41, 5, P.redS) +
    dots +
    el(42, 6.5, 2.8, 5.5, P.redS) + el(42, 6.5, 1.3, 2.6, P.tube)
  );
}

// Zavěšená ozdoba s cenovkou
function baubleTag(x, len, r) {
  const cy = len + 3 + r;
  return (
    line(x, 0, x, len + 1, P.string, 1) +
    rect(x - 2, len, 4, 3.2, P.gold, 0.6) +
    c(x, cy, r, P.red) + el(x, cy, r - 0.2, r * 0.22, P.gold) +
    c(x - r * 0.38, cy - r * 0.4, r * 0.26, P.white, ' opacity=".55"') +
    stroke(`M${x + 1.5} ${len + 1.5} Q${x + r + 4} ${len + 2} ${x + r + 5} ${len + r}`, P.string, 0.9) +
    g(`translate(${x + r + 0.5} ${len + r - 1}) rotate(-14 4.5 3.2) scale(.5)`, tag(P.white, P.whiteS, P.red))
  );
}

const floor = path('M0 118 Q80 113 160 117 T320 115 V128 H0Z', '#B9CCC3', ' opacity=".7"');

export default {
  icon: { w: 48, h: 48, svg: g('rotate(-12 24 24)', at(10.5, 4.5, 1.5, tag(P.red, P.redS, P.white))) },
  left: {
    w: 106, h: 56,
    svg: at(2, 18.5, 1.25, openBox()) + at(60, 44, 1, roll()) + hangTag(82, 12, -8, P.white, P.whiteS, P.red),
  },
  right: {
    w: 52, h: 56,
    svg: hangTag(14, 10, 6, P.red, P.redS, P.white, 1, 4) + hangTag(38, 18, -6, P.white, P.whiteS, P.red),
  },
  card: {
    w: 320, h: 128,
    svg:
      floor +
      at(10, 68, 2, openBox()) +
      at(108, 108.8, 1.6, roll()) +
      hangTag(44, 14, -8, P.red, P.redS, P.white, 1.4) +
      baubleTag(150, 22, 10) +
      hangTag(214, 28, 6, P.white, P.whiteS, P.red, 1.5, 3) +
      hangTag(254, 12, -5, P.red, P.redS, P.white, 1.3),
  },
};
