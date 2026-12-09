import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  green: '#4E9A3A', greenS: '#3A7A2A', leaf: '#6DB548', leafS: '#4F9433', drop: '#5E9E78', dropS: '#477F5E',
  white: '#FFFFFF', whiteS: '#E4ECE6', petal: '#FFFFFF', petalS: '#F6DDE7', center: '#F08BB0',
  branch: '#7A5232', red: '#E5383B', redS: '#B92629', yellow: '#FFC93C', yellowS: '#E3A51E',
  pink: '#F28AB0', pinkS: '#D2668F', orange: '#FF9F1C', orangeS: '#E07B00', dark: '#3A2A1E',
};

const n = (v) => Math.round(v * 10) / 10;

// Sněženka: stonek od (0, h) nahoru a obloukem doprava, kvítek visí dolů
function snowdrop(h, dir = 1) {
  const tx = 6 * dir;
  return (
    path(`M0 ${h} Q-4 ${h - 10} -2.5 ${h - 22} Q-1 ${h - 10} 1 ${h}Z`, P.drop) +
    path(`M0.5 ${h} Q4 ${h - 8} 3.5 ${h - 17} Q2 ${h - 8} 1.5 ${h}Z`, P.dropS) +
    stroke(`M0.5 ${h} Q0 6 ${n(tx * 0.6)} 1 Q${tx} 0 ${tx} 3`, P.drop, 1.4) +
    el(tx, 4, 1.3, 1.6, P.drop) +
    el(tx - 1.9, 8.6, 1.9, 4.4, P.white, 14 * dir) +
    el(tx + 1.9, 8.6, 1.9, 4.4, P.whiteS, -14 * dir) +
    el(tx, 9.2, 1.9, 4.6, P.white)
  );
}

// Tulipán: hlava kolem (0, 0), stonek končí na y = h
function tulip(h, fill, shade) {
  return (
    stroke(`M0 ${h} L0 4`, P.green, 1.8) +
    path(`M0 ${h} Q-7 ${h - 8} -5 ${h - 17} Q-1.5 ${h - 9} 0 ${h}Z`, P.green) +
    path(`M0.5 ${h} Q7 ${h - 6} 6 ${h - 13} Q2 ${h - 7} 0.5 ${h}Z`, P.greenS) +
    path('M-6 -1 Q-7 -9 -4.5 -10 L-2 -6 L0 -11 L2 -6 L4.5 -10 Q7 -9 6 -1 Q5 5 0 5 Q-5 5 -6 -1Z', fill) +
    path('M0 -11 L2 -6 L4.5 -10 Q7 -9 6 -1 Q5 5 0 5Z', shade)
  );
}

// Květ třešně: 5 okvětních lístků
function blossom(cx, cy, r) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    s += c(cx + r * Math.cos(a), cy + r * Math.sin(a), r * 0.9, i === 1 || i === 2 ? P.petalS : P.petal);
  }
  return s + c(cx, cy, r * 0.5, P.center);
}

// Rozkvetlá větvička visící od horní hrany: začíná v (0, 0), jde doleva dolů
function branch(len = 1) {
  const L = (v) => n(v * len);
  return (
    stroke(`M0 0 Q${L(-6)} ${L(14)} ${L(-26)} ${L(26)} Q${L(-36)} ${L(31)} ${L(-46)} ${L(32)}`, P.branch, 2) +
    stroke(`M${L(-14)} ${L(19)} Q${L(-15)} ${L(27)} ${L(-12)} ${L(34)}`, P.branch, 1.3) +
    stroke(`M${L(-30)} ${L(28)} Q${L(-34)} ${L(22)} ${L(-40)} ${L(19)}`, P.branch, 1.3) +
    el(L(-8), L(16), 3.2, 1.6, P.leaf, -40) + el(L(-22), L(30), 3.2, 1.6, P.leafS, 30) + el(L(-42), L(34), 3, 1.5, P.leaf, 10) +
    blossom(L(-5), L(10), 2.6) + blossom(L(-12), L(35), 2.8) + blossom(L(-20), L(23), 2.6) +
    blossom(L(-33), L(27), 2.7) + blossom(L(-41), L(18), 2.4) + blossom(L(-47), L(31), 2.5) +
    c(L(-27), L(33), 1.4, P.petalS) + c(L(-2), L(4), 1.2, P.petalS)
  );
}

// Motýl: tělo ve (0, 0), křídla mávají
function butterfly(anim = true) {
  const wings =
    el(-5, -3, 5, 4, P.orange, -30) + el(5, -3, 5, 4, P.orangeS, 30) +
    el(-4, 3, 3.4, 2.6, P.orange, 30) + el(4, 3, 3.4, 2.6, P.orangeS, -30) +
    c(-5.5, -3.5, 1.2, P.dark) + c(5.5, -3.5, 1.2, P.dark);
  return (
    g('', wings + (anim ? '<animateTransform attributeName="transform" type="scale" values="1 1;.35 1;1 1" dur=".9s" repeatCount="indefinite"/>' : '')) +
    el(0, 0, 1, 5, P.dark) +
    stroke('M-0.4 -4.5 Q-2 -8 -3 -8.5', P.dark, 0.7) + stroke('M0.4 -4.5 Q2 -8 3 -8.5', P.dark, 0.7)
  );
}

// Včela: střed (0, 0), letí doleva
function bee() {
  return (
    el(1, -4.2, 2.6, 3.4, '#FFFFFF', 25, ' opacity=".85"') + el(3.6, -3.6, 2.2, 3, '#FFFFFF', 45, ' opacity=".75"') +
    el(0, 0, 5, 3.4, P.yellow) +
    path('M-1.6 -3.2 Q-0.6 0 -1.6 3.2 L-0.2 3.3 Q0.8 0 -0.2 -3.3Z', P.dark) +
    path('M1.6 -3.1 Q2.6 0 1.6 3.1 L3 2.8 Q3.8 0 3 -2.8Z', P.dark) +
    c(-4, -0.8, 0.7, P.dark) + poly('5,0 7,-0.6 5,0.8', P.dark)
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(24, 21, 1.6, tulip(16, P.red, P.redS)) },
  left: {
    w: 100, h: 56,
    svg:
      at(6, 20, 1.08, snowdrop(33)) + at(17, 12, 1.08, snowdrop(41)) + at(30, 25, 1.08, snowdrop(29, -1)) +
      at(52, 23, 1, tulip(33, P.red, P.redS)) + at(70, 16, 1, tulip(40, P.yellow, P.yellowS)) + at(88, 28, 1, tulip(28, P.pink, P.pinkS)),
  },
  right: {
    w: 72, h: 56,
    svg: at(66, 0, 1, g('', branch() + swing(0, 0, 2, 5))) + at(14, 44, 1, bee()),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 116 Q80 107 160 113 T320 110 V128 H0Z', P.leaf, ' opacity=".45"') +
      at(132, 0, 1.8, branch()) +
      at(16, 80, 1.5, snowdrop(32)) + at(32, 70, 1.5, snowdrop(39)) + at(50, 84, 1.5, snowdrop(29, -1)) +
      at(176, 60, 1.6, tulip(42, P.red, P.redS)) + at(202, 48, 1.6, tulip(50, P.yellow, P.yellowS)) +
      at(228, 66, 1.6, tulip(39, P.pink, P.pinkS)) + at(254, 56, 1.6, tulip(45, P.red, P.redS)) +
      at(150, 50, 1.7, butterfly()) + at(286, 78, 1.5, bee()),
  },
};
