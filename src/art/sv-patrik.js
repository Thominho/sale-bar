import { c, el, rect, path, stroke, g, at, star, heart } from './_shapes.js';

const P = {
  leaf: '#7FD681', leafS: '#5EBB68', stem: '#5EBB68',
  hat: '#3DBB68', hatS: '#2C9A53', hatT: '#4CCB76', band: '#173322', gold: '#F5C542', goldS: '#D9A62A', goldL: '#FFE69A',
  pot: '#2B2E2C', potS: '#1A1C1B', potRim: '#3E4240',
  red: '#E8483C', orange: '#F39A2B', yellow: '#F5C542', green: '#9FE0B5', blue: '#4FA3E0',
  cloud: '#FFFFFF', cloudS: '#DDEDE3', hill: '#2E9255', hillS: '#26844B', white: '#FFFFFF',
};

const n = (v) => Math.round(v * 10) / 10;

// Trojlístek: střed (cx, cy), velikost lístku s, stonek dolů o délce len
export function shamrock(cx, cy, s, len = 0, bend = 2) {
  const k = s * 0.4;
  const leaf = (a, col) => g(`rotate(${a} ${n(cx)} ${n(cy)})`, heart(cx, cy - k, s, col));
  return (
    (len ? stroke(`M${n(cx)} ${n(cy)} Q${n(cx + bend)} ${n(cy + len * 0.6)} ${n(cx - bend * 0.4)} ${n(cy + len)}`, P.stem, Math.max(1, s * 0.12)) : '') +
    leaf(-120, P.leaf) + leaf(0, P.leaf) + leaf(120, P.leafS) +
    c(cx - s * 0.3, cy - s * 0.74, s * 0.08, P.white, ' opacity=".55"') +
    c(cx, cy, s * 0.1, P.leafS)
  );
}

// Zelený klobouk s páskem a zlatou přezkou: 44 × 32, stojí na y = 0, střed x = 0
export function hat(clover = true) {
  return (
    el(0, -3.2, 21, 3.6, P.hatS) +
    path('M-13 -4 L-10.5 -30 Q0 -32 10.5 -30 L13 -4Z', P.hat) +
    path('M3 -4 L3.4 -31 Q8 -30.8 10.5 -30 L13 -4Z', P.hatS) +
    el(0, -30, 10.5, 2, P.hatT) +
    path('M-12.2 -12.5 L12.2 -12.5 L12.8 -6.5 L-12.8 -6.5Z', P.band) +
    rect(-4.6, -13.6, 9.2, 8.2, P.gold, 1) + rect(-2.4, -11.4, 4.8, 3.8, P.band) + rect(0.6, -13.6, 4, 8.2, P.goldS, 1) + rect(0.6, -11.4, 1.8, 3.8, P.band) +
    path('M-21 -3.4 Q-21 -0.2 0 0 Q21 -0.2 21 -3.4 Q12 -1.6 0 -1.6 Q-12 -1.6 -21 -3.4Z', P.hatS) +
    (clover ? shamrock(-8.4, -16.4, 6) : '')
  );
}

// Zlatka (minca) se středem (x, y)
const coin = (x, y, r, rot = 0) =>
  el(x, y, r, r * 0.42, P.goldS, rot) + el(x, y - r * 0.12, r, r * 0.38, P.gold, rot) + el(x - r * 0.25, y - r * 0.2, r * 0.32, r * 0.1, P.goldL, rot);

// Hrnec zlaťáků: 30 × 30, stojí na y = 0, střed x = 0
export function pot() {
  const heap =
    path('M-12.5 -19 Q-9 -28 0 -28.5 Q9 -28 12.5 -19Z', P.gold) +
    path('M2 -28.4 Q9 -28 12.5 -19 L2 -19Z', P.goldS) +
    coin(-6, -22.5, 3.6, -10) + coin(4, -25, 3.4, 12) + coin(-1, -19.6, 3.6) + coin(7.5, -20.4, 3.2, -8);
  return (
    heap +
    path('M-13.6 -18 Q-16 -8 -10 -2.4 L10 -2.4 Q16 -8 13.6 -18Z', P.pot) +
    path('M3 -18 L13.6 -18 Q16 -8 10 -2.4 L3 -2.4Z', P.potS) +
    rect(-10, -2.8, 4, 2.8, P.potS, 1) + rect(6, -2.8, 4, 2.8, P.potS, 1) +
    rect(-15, -20.4, 30, 3.6, P.potRim, 1.8) +
    el(-9.5, -11, 1.4, 3.2, P.white, 18, ' opacity=".18"')
  );
}

// Duha: střed (cx, cy), vnější poloměr R, šířka pruhu w
function rainbow(cx, cy, R, w) {
  return [P.red, P.orange, P.yellow, P.green, P.blue]
    .map((col, i) => {
      const r = R - w / 2 - i * w;
      return stroke(`M${n(cx - r)} ${n(cy)} A${n(r)} ${n(r)} 0 0 1 ${n(cx + r)} ${n(cy)}`, col, w, ' stroke-linecap="butt"');
    })
    .join('');
}

// Obláček: střed dole (x, y), velikost s
const cloud = (x, y, s) =>
  c(x - 5 * s, y - 3.4 * s, 3.6 * s, P.cloud) + c(x + 0.5 * s, y - 6 * s, 5 * s, P.cloud) + c(x + 5.6 * s, y - 3.4 * s, 3.6 * s, P.cloud) +
  rect(x - 8.6 * s, y - 3.6 * s, 17.8 * s, 3.6 * s, P.cloud, 1.8 * s) + rect(x - 7 * s, y - 1.2 * s, 14.6 * s, 1.2 * s, P.cloudS, 0.6 * s);

// Lesk na zlatě
const sparkle = (x, y, r, begin = 0) =>
  g('', star(x, y, r, r * 0.28, P.goldL, 4, -90) +
    `<animate attributeName="opacity" values="1;.25;1" dur="2.4s" begin="${begin}s" repeatCount="indefinite"/>`);

export default {
  icon: { w: 48, h: 48, svg: shamrock(24, 20.5, 19.5, 24, 4) },
  left: {
    w: 100, h: 56,
    svg: at(25, 56, 1.05, hat(false)) + at(70, 56, 1.05, pot()) + shamrock(92, 46, 7, 10),
  },
  right: {
    w: 70, h: 56,
    svg: rainbow(35, 36, 26, 3.4) + cloud(12, 41, 1) + cloud(59, 41, 0.9),
  },
  card: {
    w: 320, h: 128,
    svg:
      rainbow(166, 122, 86, 6.6) +
      sparkle(228, 66, 4.5) +
      path('M0 112 Q40 98 92 106 Q130 112 170 116 Q240 118 320 108 V128 H0Z', P.hill) +
      path('M150 128 Q220 112 320 114 V128Z', P.hillS) +
      at(50, 112, 1.65, hat()) +
      at(236, 126, 1.6, pot()) +
      sparkle(222, 74, 3, 1.1) +
      coin(266, 123, 4.2, -6) + coin(274, 125, 3.6, 10) +
      shamrock(122, 106, 9, 14) + shamrock(140, 112, 7, 11, -2) + shamrock(292, 100, 9, 14) + shamrock(20, 100, 7, 10),
  },
};
