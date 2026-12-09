import { c, el, rect, poly, path, stroke, g, at, star, spin } from './_shapes.js';

const P = {
  pink: '#FF5D8F', pinkS: '#E04377', pinkD: '#9E2552', yellow: '#FFD23F', yellowS: '#E5B526', cream: '#FFF3C4',
  teal: '#0B3B3C', tealM: '#1F7A7C', blue: '#3FA7F5', blueS: '#2C88D0',
  face: '#FFE6CC', faceS: '#F4CDA6', cheek: '#FF9DB8', nose: '#FF4D6D', white: '#FFFFFF',
  peel: '#FFD23F', peelS: '#E5B526', peelIn: '#FFF1B3', tip: '#6B4E1A', spot: '#B8862A', ground: '#FFFFFF',
};

const n = (v) => Math.round(v * 10) / 10;
const SPLINE = 'calcMode="spline" keyTimes="0;.3;.62;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1"';

// Hlava šaška s límcem: střed hlavy (0, 0)
function jester() {
  return (
    // límec
    [-9, -4.5, 0, 4.5, 9].map((x, i) => c(x, 8.6 - Math.abs(x) * 0.12, 3.6, i % 2 ? P.yellowS : P.yellow)).join('') +
    // čepice se dvěma cípy a rolničkami
    path('M-8.4 -3 Q-12 -10 -16 -9.6 Q-11 -14.6 -1 -8.4Z', P.pink) +
    path('M8.4 -3 Q12 -10 16 -9.6 Q11 -14.6 1 -8.4Z', P.blue) +
    path('M-7.6 -4 Q-6 -13 0 -12 Q6 -13 7.6 -4Z', P.yellow) + path('M0 -12 Q6 -13 7.6 -4 L0 -4Z', P.yellowS) +
    c(-16.2, -9.4, 2.1, P.yellow) + c(16.2, -9.4, 2.1, P.pink) +
    // obličej
    c(0, 0, 8, P.face) + path('M0 -8 A8 8 0 0 1 0 8 A4.4 8 0 0 0 0 -8Z', P.faceS) +
    rect(-8.2, -5.4, 16.4, 2.6, P.pinkS, 1.3) +
    c(-3, -0.6, 1.1, P.teal) + c(3, -0.6, 1.1, P.teal) +
    c(-5, 2.6, 1.6, P.cheek, ' opacity=".8"') + c(5, 2.6, 1.6, P.cheek, ' opacity=".8"') +
    stroke('M-3 3.4 Q0 6.4 3 3.4', P.teal, 1.1) +
    c(0, 1.4, 1.7, P.nose)
  );
}

// Pružina od (0, 0) nahoru do výšky h
const spring = (h, w = 6) => {
  const k = 6;
  let d = 'M0 0';
  for (let i = 1; i <= k; i++) d += ` L${i % 2 ? -w : w} ${n((-h * (i - 0.5)) / k)}`;
  return stroke(`${d} L0 ${-h}`, P.teal, 1.7);
};

// Krabička s klikou a šaškem na pružině: střed předku dole (0, 0), výška asi 58.
export function jackBox(anim = true) {
  const d = 7, a = 24, top = -a;
  const L = 12;
  const springAnim = anim ? `<animateTransform attributeName="transform" type="scale" values="1 1;1 .8;1 1.08;1 1" dur="2.2s" repeatCount="indefinite" ${SPLINE}/>` : '';
  const headAnim = anim ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${n(L * 0.2)};0 ${n(-L * 0.08)};0 0" dur="2.2s" repeatCount="indefinite" ${SPLINE}/>` : '';
  const crank = g('', rect(-0.9, -0.9, 7.4, 1.8, P.yellowS, 0.9) + c(6, 0, 1.9, P.yellow) + (anim ? spin(0, 0, 3) : ''));
  return (
    // víko (otevřené dozadu)
    poly(`${-a / 2 + d},${top - d} ${a / 2 + d},${top - d} ${a / 2 + d + 5},${top - d - 13} ${-a / 2 + d + 5},${top - d - 13}`, P.blue) +
    poly(`${a / 2 + d - 6},${top - d} ${a / 2 + d},${top - d} ${a / 2 + d + 5},${top - d - 13} ${a / 2 + d - 1},${top - d - 13}`, P.blueS) +
    // vnitřek krabičky
    poly(`${-a / 2},${top} ${-a / 2 + d},${top - d} ${a / 2 + d},${top - d} ${a / 2},${top}`, P.pinkD) +
    // pružina a hlava
    at(d / 2, top - d / 2, 1, g('', spring(L) + springAnim)) +
    at(d / 2, top - d / 2 - L - 8.6, 1, g('', jester() + headAnim)) +
    // přední stěna krabičky (zakrývá spodek pružiny)
    poly(`${-a / 2},${top} ${a / 2},${top} ${a / 2 + d * 0.5},${top - d * 0.5} ${-a / 2 + d * 0.5},${top - d * 0.5}`, P.pinkD) +
    rect(-a / 2, top, a, a, P.pink) +
    poly(`${a / 2},${top} ${a / 2 + d},${top - d} ${a / 2 + d},${-d} ${a / 2},0`, P.pinkS) +
    star(0, top + a / 2, 7, 3, P.yellow) +
    c(-a / 2 + 3.4, top + 3.4, 1.2, P.yellow) + c(a / 2 - 3.4, top + 3.4, 1.2, P.yellow) +
    c(-a / 2 + 3.4, -3.4, 1.2, P.yellow) + c(a / 2 - 3.4, -3.4, 1.2, P.yellow) +
    // klika na boku
    c(a / 2 + d / 2, top + a / 2 - d / 2, 1.6, P.yellowS) +
    at(a / 2 + d / 2 + 2.6, top + a / 2 - d / 2, 1, crank) +
    rect(a / 2 + d / 2, top + a / 2 - d / 2 - 0.8, 3, 1.6, P.yellowS)
  );
}

// Slupka od banánu: střed dole (0, 0), asi 32 × 20
export function peel() {
  return (
    // zadní cíp
    path('M-1.4 -10 Q1 -17 6.6 -17.6 Q4 -14 2.6 -9Z', P.peelIn) +
    // levý a pravý cíp
    path('M-2.2 -11 Q-10 -12.4 -15.6 -1.4 Q-16.2 0.4 -14.4 0 Q-9 -6.4 -1.2 -6Z', P.peel) +
    path('M-1.2 -6 Q-9 -6.4 -14.4 0 Q-9.6 -4.4 -1.6 -4.4Z', P.peelIn) +
    path('M2.2 -11 Q10 -12.4 15.6 -1.4 Q16.2 0.4 14.4 0 Q9 -6.4 1.2 -6Z', P.peelS) +
    path('M1.2 -6 Q9 -6.4 14.4 0 Q9.6 -4.4 1.6 -4.4Z', P.peelIn, ' opacity=".75"') +
    // neoloupaný konec se stopkou
    path('M-3.4 -6 Q-3.8 -13 -1.4 -18 L1.4 -18 Q3.8 -13 3.4 -6Z', P.peel) +
    path('M0.4 -18 L1.4 -18 Q3.8 -13 3.4 -6 L0.4 -6Z', P.peelS) +
    rect(-1.4, -21, 2.8, 3.6, P.tip, 0.8) +
    // přední cíp
    path('M-3.6 -7 Q-6 -2.6 -3.4 0.6 L3.4 0.6 Q6 -2.6 3.6 -7Z', P.peel) +
    path('M-2.2 -6.2 Q-3.6 -2.4 -1.8 0.6 L1.8 0.6 Q3.6 -2.4 2.2 -6.2Z', P.peelIn) +
    c(-9.6, -6.4, 0.7, P.spot) + c(10.4, -6.2, 0.8, P.spot) + c(-1.6, -12.6, 0.6, P.spot) + c(-13.6, -2.2, 0.6, P.spot)
  );
}

// Konfety: [x, y, barva, natočení] – natočení 0 = kolečko
const confetti = (list, s = 1) =>
  list.map(([x, y, col, t]) => (t ? rect(x - 2.2 * s, y - 0.9 * s, 4.4 * s, 1.8 * s, col, 0.4 * s, ` transform="rotate(${t} ${x} ${y})"`) : c(x, y, 1.4 * s, col))).join('');

export default {
  icon: { w: 48, h: 48, svg: at(19.5, 47.5, 0.76, jackBox(false)) },
  left: {
    w: 76, h: 56,
    svg:
      at(26, 56, 0.84, jackBox()) +
      confetti([[54, 14, P.pink, 30], [62, 30, P.tealM, 0], [70, 10, P.yellowS, -40], [66, 46, P.pink, 50], [4, 18, P.yellowS, 60], [56, 52, P.yellowS, 0]]),
  },
  right: {
    w: 64, h: 56,
    svg:
      at(34, 55, 1.05, peel()) +
      confetti([[8, 10, P.pink, 25], [24, 18, P.yellowS, 0], [42, 6, P.tealM, -30], [56, 16, P.pink, 0], [12, 30, P.tealM, 70], [52, 32, P.yellowS, -15]], 1.1),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q80 111 160 116 T320 114 V128 H0Z', P.ground, ' opacity=".45"') +
      at(128, 124, 1.8, jackBox()) +
      at(232, 123, 1.75, peel()) +
      confetti([
        [40, 30, P.pink, 30], [64, 60, P.yellowS, 0], [30, 88, P.tealM, -40], [86, 22, P.tealM, 0], [96, 84, P.pink, 60],
        [190, 26, P.yellowS, -20], [206, 64, P.pink, 0], [250, 36, P.tealM, 45], [274, 70, P.yellowS, 0], [292, 28, P.pink, -60],
        [262, 96, P.pink, 20], [180, 96, P.tealM, 0], [58, 112, P.yellowS, -30], [300, 108, P.tealM, 0],
      ], 1.5),
  },
};
