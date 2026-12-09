import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  red: '#D2432A', redS: '#A9301C', blue: '#2F6DB5', blueS: '#22528C', green: '#2E7D32', greenS: '#215C25',
  white: '#FFFFFF', yellow: '#FFD34D', willow: '#9C7A45', willowS: '#6F5229',
  bunny: '#A8907A', bunnyS: '#857059', ear: '#F2A6B3', chick: '#F2A900', chickS: '#D48A00', beak: '#E8742A',
  catkin: '#B9B3A8', catkinL: '#E6E1D8', twig: '#6E4B2A', grass: '#7DB33A', grassS: '#5E9128',
  jug: '#3D7FB0', jugS: '#2D6189', string: '#7A5C1A', dark: '#3A2A12',
};

const n = (v) => Math.round(v * 10) / 10;

// Vajíčko 19 × 24, střed (0, 0), spodek na y = 12
const EGG = 'M0 -12 C6.5 -12 10 -1.2 10 3.6 C10 9 5.3 12 0 12 C-5.3 12 -10 9 -10 3.6 C-10 -1.2 -6.5 -12 0 -12Z';
const EGG_SHADE = 'M0 -12 C6.5 -12 10 -1.2 10 3.6 C10 9 5.3 12 0 12 C4.6 9.6 6.4 5.4 6.2 1.2 C6 -4.8 3.6 -10.2 0 -12Z';

// Kraslice s lidovým ornamentem
function egg(kind = 'red') {
  if (kind === 'red') {
    return (
      path(EGG, P.red) + path(EGG_SHADE, P.redS) +
      stroke('M-8 0 L8 0', P.white, 0.9) + stroke('M-8.4 6.2 L8.4 6.2', P.white, 0.9) +
      stroke('M-7 4.6 L-5 1.6 L-3 4.6 L-1 1.6 L1 4.6 L3 1.6 L5 4.6 L7 1.6', P.white, 0.9) +
      [-5, -2.5, 0, 2.5, 5].map((x) => c(x, -3.2, 0.8, P.white)).join('') +
      [-4, -1.3, 1.3, 4].map((x) => c(x, 8.6, 0.7, P.white)).join('') +
      el(0, -9, 0.9, 1.7, P.white) + el(0, -6, 0.9, 1.7, P.white) + el(-1.5, -7.5, 1.7, 0.9, P.white) + el(1.5, -7.5, 1.7, 0.9, P.white)
    );
  }
  if (kind === 'blue') {
    return (
      path(EGG, P.blue) + path(EGG_SHADE, P.blueS) +
      stroke('M-8.6 -1 L8.6 -1', P.yellow, 1.1) + stroke('M-8.6 7 L8.6 7', P.yellow, 1.1) +
      stroke('M-8 3 Q-6 0.6 -4 3 T0 3 T4 3 T8 3', P.yellow, 0.9) +
      [-3, 0, 3].map((x) => el(x, -6, 0.9, 1.8, P.white)).join('') +
      [-4.5, -1.5, 1.5, 4.5].map((x) => c(x, 9.4, 0.7, P.yellow)).join('')
    );
  }
  return (
    path(EGG, P.green) + path(EGG_SHADE, P.greenS) +
    stroke('M-8.4 1 L8.4 1', P.white, 0.9) +
    [-6, -3, 0, 3, 6].map((x) => poly(`${x - 1.2},5.6 ${x + 1.2},5.6 ${x},2.6`, P.yellow)).join('') +
    [-4, 0, 4].map((x) => c(x, -4, 1, P.white)).join('') + c(0, -8.5, 0.9, P.red) +
    [-3, 0, 3].map((x) => c(x, 8.8, 0.8, P.red)).join('')
  );
}

// Pomlázka: spletená z proutí od (x0, y0) k (x1, y1), na špičce stuhy
function pomlazka(x0, y0, x1, y1, ribbonLen = 16) {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const steps = Math.floor(len / 2.6);
  let s = line(x0, y0, x0 + dx * 0.12, y0 + dy * 0.12, P.willowS, 3);
  for (let i = 2; i <= steps; i++) {
    const t = i / steps;
    const rx = 2.4 - t * 0.9;
    s += el(x0 + dx * t, y0 + dy * t, rx, rx * 0.5, i % 2 ? P.willow : P.willowS, n(ang + (i % 2 ? 35 : -35)));
  }
  s += el(x0 + dx * 0.1, y0 + dy * 0.1, 2.2, 1.8, P.red, n(ang));
  const cols = [P.red, P.blue, P.green, P.white, P.yellow];
  cols.forEach((col, i) => {
    const off = (i - 2) * 1.6;
    const l = ribbonLen + (i % 2 ? 3 : 0);
    s += stroke(`M${n(x1)} ${n(y1)} Q${n(x1 + 3 + off)} ${n(y1 + l * 0.4)} ${n(x1 + off)} ${n(y1 + l * 0.65)} T${n(x1 + 2 + off * 1.6)} ${n(y1 + l)}`, col, 2);
  });
  return s;
}

// Zajíček sedící, hledí doleva; spodek na y = 0
function bunny() {
  return (
    el(-3.8, -21, 1.8, 6, P.bunny, -12) + el(-3.8, -21, 0.8, 4.4, P.ear, -12) +
    el(-0.8, -21.4, 1.8, 6, P.bunnyS, 14) +
    el(2, -7.5, 9, 7.5, P.bunny) +
    path('M4 -14.6 A9 7.5 0 0 1 11 -7.5 A9 7.5 0 0 1 4 -0.2Z', P.bunnyS) +
    c(5, -4.5, 4.5, P.bunnyS) +
    c(-4, -12.5, 5, P.bunny) +
    c(-6, -13.5, 0.9, P.dark) + c(-8.8, -11.2, 0.9, P.ear) +
    el(-4, -0.8, 3, 1.4, P.bunnyS) +
    c(11, -6, 2.6, P.white)
  );
}

// Kuřátko v rozbité kraslici; spodek na y = 12 (stejně jako vajíčko)
function chick() {
  const zig = 'M-9.8 1 L-7 -2 L-5 1 L-2.5 -2.4 L0 1 L2.5 -2.2 L5 1 L7.2 -1.8 L9.8 1';
  return (
    c(0, -3, 6.4, P.chick) + path('M1 -9.3 A6.4 6.4 0 0 1 1 3.3Z', P.chickS) +
    c(-1.5, -10.5, 4.2, P.chick) + path('M-1.5 -14.7 A4.2 4.2 0 0 1 2.7 -10.5 A4.2 4.2 0 0 1 -1.5 -6.3Z', P.chickS) +
    c(-3, -11.4, 0.8, P.dark) + poly('-5.4,-10.6 -8.2,-9.6 -5.4,-8.8', P.beak) +
    path(`${zig} L10 3.6 C10 9 5.3 12 0 12 C-5.3 12 -10 9 -10 3.6Z`, P.red) +
    path('M5 1 L7.2 -1.8 L9.8 1 L10 3.6 C10 9 5.3 12 0 12 C4.6 9.6 6.4 5.4 6.2 1.2Z', P.redS) +
    stroke('M-8.4 5.4 L8.6 5.4', P.white, 0.9) + [-4, -1.3, 1.3, 4].map((x) => c(x, 8.6, 0.7, P.white)).join('')
  );
}

// Větvička kočiček od (0, 0) nahoru do výšky h
function catkins(h, bend = 4) {
  let s = stroke(`M0 0 Q${bend} ${-h * 0.5} ${bend * 0.4} ${-h}`, P.twig, 1.3);
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const x = 2 * (1 - t) * t * bend + t * t * bend * 0.4;
    const y = -h * t;
    const side = i % 2 ? -1 : 1;
    s += el(x + side * 2, y, 1.6, 2.6, P.catkin, side * 30) + el(x + side * 1.6, y - 0.8, 0.7, 1.2, P.catkinL, side * 30);
  }
  return s;
}

// Zavěšená kraslice na stužce
function hangEgg(len, kind, s = 1) {
  return line(0, 0, 0, len + 1, P.string, 1, ' opacity=".7"') +
    el(-2, len, 2.2, 1.3, P.red, 25) + el(2, len, 2.2, 1.3, P.redS, -25) +
    at(0, len + 12 * s, s, egg(kind));
}

const grassTufts = (x0, x1, y) => {
  let s = '';
  for (let x = x0; x < x1; x += 9) {
    s += path(`M${x} ${y} Q${x + 1} ${y - 6} ${x - 1} ${y - 9} Q${x + 3} ${y - 5} ${x + 3} ${y}Z`, x % 2 ? P.grass : P.grassS);
  }
  return s;
};

export default {
  icon: { w: 48, h: 48, svg: at(24, 24, 1.7, egg('red')) },
  left: {
    w: 104, h: 56,
    svg:
      at(4, 56, 1.25, pomlazka(0, -2, 36, -40, 13)) +
      at(66, 42, 1.15, egg('red')) + at(88, 46, 0.85, egg('blue')),
  },
  right: {
    w: 60, h: 56,
    svg:
      at(16, 0, 1, g('', hangEgg(8, 'green', 0.95) + swing(0, 0, 4, 4))) +
      at(42, 0, 1, hangEgg(18, 'blue', 0.8)),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 114 Q80 106 160 112 T320 109 V128 H0Z', P.grass, ' opacity=".55"') +
      path('M22 128 L24 100 Q24 94 30 94 L54 94 Q60 94 60 100 L62 128Z', P.jug) +
      path('M42 94 L54 94 Q60 94 60 100 L62 128 L46 128Z', P.jugS) +
      stroke('M60 102 Q70 104 66 116', P.jugS, 3) +
      rect(24, 104, 37, 2.4, P.white, 0, ' opacity=".8"') +
      at(36, 96, 1.5, catkins(52, -6)) + at(44, 96, 1.5, catkins(62, 5)) + at(50, 96, 1.4, catkins(48, 10)) +
      at(30, 30, 1, hangEgg(6, 'red', 0.9)) + at(70, 40, 1, hangEgg(5, 'blue', 0.8)) +
      at(118, 124, 1.7, bunny()) +
      at(170, 104, 1.6, chick()) +
      pomlazka(198, 124, 262, 54, 22) +
      at(282, 110, 1.4, egg('blue')) + at(232, 114, 1.15, egg('green')) +
      grassTufts(4, 316, 128),
  },
};
