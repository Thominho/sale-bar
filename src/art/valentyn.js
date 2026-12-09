import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  red: '#D7263D', redS: '#A8182C', redD: '#7E1022', pink: '#F28AA0', pinkS: '#D9667F',
  ginger: '#A0612F', gingerS: '#7E4720', icing: '#FFF7F0',
  paper: '#FFFFFF', paperS: '#F1E1DA', paperD: '#E2C9BF',
  leaf: '#3E8E4F', leafS: '#2C6E3A', string: '#8E3A52',
};

const n = (v) => Math.round(v * 10) / 10;

// Obrys srdce jako "d" (střed cx, cy, šířka s); svisle zhruba -9,6k … +8k
function heartD(cx, cy, s) {
  const k = s / 20;
  const p = (x, y) => `${n(cx + x * k)},${n(cy + y * k)}`;
  return `M${p(0, 8)} C${p(-2, 6)} ${p(-10, 1)} ${p(-10, -4)} C${p(-10, -9)} ${p(-4, -11)} ${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`;
}

// Srdce s tmavší pravou polovinou a odleskem
function heart2(cx, cy, s, fill, shade, hl = true) {
  const k = s / 20;
  const p = (x, y) => `${n(cx + x * k)},${n(cy + y * k)}`;
  return (
    path(heartD(cx, cy, s), fill) +
    path(`M${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`, shade) +
    (hl ? el(cx - 5 * k, cy - 5.5 * k, 2.2 * k, 1.3 * k, '#FFFFFF', -35, ' opacity=".5"') : '')
  );
}

// Obálka se srdíčkovou pečetí, levý horní roh v (0, 0)
function envelope(w, h) {
  const cx = w / 2;
  return (
    rect(0, 0, w, h, P.paperS, 1.5) +
    poly(`0,${h} ${cx},${n(h * 0.42)} ${w},${h}`, P.paper) +
    poly(`${cx},${n(h * 0.42)} ${w},${h} ${w},1`, P.paperD) +
    poly(`0,0 ${w},0 ${cx},${n(h * 0.6)}`, P.paper) +
    poly(`${cx},${n(h * 0.6)} ${w},0 ${cx},0`, P.paperS) +
    heart2(cx, h * 0.58, w * 0.3, P.red, P.redS, false)
  );
}

// Růže: hlava nahoře kolem (0, 4), stonek končí na y = 40
function rose() {
  return (
    stroke('M0 40 Q-1.5 27 0 13', P.leaf, 2) +
    el(-5, 28, 5, 2.2, P.leaf, 28) +
    el(5, 32, 5, 2.2, P.leafS, -28) +
    poly('-4,12.5 0,10 4,12.5 0,15', P.leaf) +
    el(0, 4, 5.2, 4.6, P.red) +
    path('M0 -0.6 A5.2 4.6 0 0 1 0 8.6Z', P.redS) +
    stroke('M-1.6 3 Q0 1.2 1.6 3 Q2.2 5.6 -0.4 5.9 Q-3.4 5.6 -3.1 2.4', P.redD, 1.1) +
    path('M-7.5 4 Q-7.5 14 0 14 Q7.5 14 7.5 4 Q4 7.4 0 5.4 Q-4 7.4 -7.5 4Z', P.red) +
    path('M0 5.4 Q4 7.4 7.5 4 Q7.5 14 0 14Z', P.redS)
  );
}

// Perníkové srdce z pouti zavěšené na stužce, provázek začíná v (0, 0)
function ginger(len, s) {
  const k = s / 20;
  const cy = len + 2 + 9.6 * k;
  return (
    line(0, 0, 0, len + 3, P.string, 1, ' opacity=".7"') +
    heart2(0, cy, s, P.ginger, P.gingerS, false) +
    stroke(heartD(0, cy - 0.4 * k, s * 0.74), P.icing, 1.1) +
    path(heartD(0, cy - 1 * k, s * 0.3), P.red) +
    c(-5 * k, cy - 3.4 * k, 0.8, P.icing) + c(5 * k, cy - 3.4 * k, 0.8, P.icing) + c(0, cy + 4.2 * k, 0.8, P.icing) +
    el(-2.6, len + 3, 2.8, 1.6, P.red, 20) + el(2.6, len + 3, 2.8, 1.6, P.red, -20) + c(0, len + 3, 1.2, P.redS)
  );
}

// Malé zavěšené srdíčko
function hangHeart(len, s, fill, shade) {
  const k = s / 20;
  return line(0, 0, 0, len + 1, P.string, 1, ' opacity=".6"') + heart2(0, len + 9.6 * k, s, fill, shade, false);
}

export default {
  icon: { w: 48, h: 48, svg: heart2(24, 26, 40, P.red, P.redS) },
  left: {
    w: 96, h: 56,
    svg:
      at(4, 36, 1, envelope(30, 20)) +
      at(46, 16, 1, rose()) +
      heart2(36, 14, 11, P.pink, P.pinkS, false) +
      heart2(74, 44, 30, P.red, P.redS),
  },
  right: {
    w: 64, h: 56,
    svg:
      at(24, 0, 1, g('', ginger(7, 26) + swing(0, 0, 4, 4.2))) +
      at(52, 0, 1, hangHeart(17, 11, P.pink, P.pinkS)),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 116 Q80 108 160 114 T320 112 V128 H0Z', '#FFFFFF', ' opacity=".35"') +
      at(16, 88, 2, envelope(30, 20)) +
      at(102, 48, 2, rose()) +
      at(132, 64, 1.6, rose()) +
      heart2(186, 104, 44, P.red, P.redS) +
      heart2(80, 40, 16, P.pink, P.pinkS, false) +
      at(232, 0, 1.6, g('', ginger(9, 26) + swing(0, 0, 3, 4.6))) +
      at(270, 0, 1.4, hangHeart(26, 11, P.pink, P.pinkS)) +
      heart2(246, 118, 14, P.pink, P.pinkS, false),
  },
};
