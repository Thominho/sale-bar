import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  snow: '#FFFFFF', snowS: '#DCEAF5', pot: '#D9363E', potS: '#B02831', coal: '#0E2E52', carrot: '#F08A24', twig: '#7A4A2A',
  red: '#D9363E', redS: '#B02831', wool: '#FFFFFF', woolS: '#DCEAF5',
  wood: '#C98B4E', woodS: '#A06A34', runner: '#7A4A2A', string: '#5E7C99',
};

// Sněhulák s hrncem na hlavě: 36×52, stojí na y = 52
function snowman() {
  return (
    stroke('M11 27 L3 20 M5.6 22.4 L3.6 18.6', P.twig, 1.4) +
    stroke('M25 27 L33 20 M30.4 22.4 L32.4 18.6', P.twig, 1.4) +
    c(18, 42, 10, P.snow) + path('M18 32 A10 10 0 0 1 18 52Z', P.snowS) +
    c(18, 26.5, 7.5, P.snow) + path('M18 19 A7.5 7.5 0 0 1 18 34Z', P.snowS) +
    c(18, 13.5, 6, P.snow) + path('M18 7.5 A6 6 0 0 1 18 19.5Z', P.snowS) +
    rect(11.5, 18.6, 13, 3.2, P.red, 1.5) + rect(19.6, 20, 3.4, 8, P.redS, 1) +
    c(15.8, 12.4, 0.95, P.coal) + c(20.2, 12.4, 0.95, P.coal) +
    poly('18,14 25,15.6 18,16.6', P.carrot) +
    c(16.6, 25.6, 1, P.coal) + c(16.6, 30, 1, P.coal) +
    g('rotate(-8 18 9)',
      rect(12.2, 1.4, 11.6, 7.4, P.pot, 1) + rect(18, 1.4, 5.8, 7.4, P.potS) +
      rect(10.8, 7.6, 14.4, 2, P.potS, 0.8) +
      rect(9.4, 3, 3, 1.6, P.potS, 0.6) + rect(23.6, 3, 3, 1.6, P.potS, 0.6) +
      c(14.6, 4, 0.7, P.snow) + c(16, 6.2, 0.45, P.snow))
  );
}

// Palčák visící za manžetu (prsty dolů): 16×24
function mitten(flip = false) {
  const dots =
    [4, 7.6, 11].map((x) => rect(x - 0.75, 9.6, 1.5, 1.5, P.wool)).join('') +
    [5.8, 9.4].map((x) => rect(x - 0.75, 13, 1.5, 1.5, P.wool)).join('') +
    [4, 7.6, 11].map((x) => rect(x - 0.75, 16.4, 1.5, 1.5, P.wool)).join('');
  const m =
    el(1.8, 12.5, 2.6, 4.4, P.red, 18) +
    path('M1.8 5 L13.2 5 L13.6 16.5 Q13.6 23 7.6 23 Q1.6 23 1.4 16.5Z', P.red) +
    path('M7.6 5 L13.2 5 L13.6 16.5 Q13.6 23 7.6 23Z', P.redS) +
    dots +
    rect(1, 0, 13, 5.4, P.wool, 1.2) + rect(7.6, 0, 6.4, 5.4, P.woolS) +
    line(3.6, 1.2, 3.6, 4.2, P.woolS, 0.8) + line(6, 1.2, 6, 4.2, P.woolS, 0.8);
  return flip ? g('translate(15 0) scale(-1 1)', m) : m;
}

function hangMitten(x, len, flip, s = 1, sw = 0) {
  const content = line(x, 0, x, len + 1, P.string, 1) + g(`translate(${x - 7.5 * s} ${len}) scale(${s})`, mitten(flip));
  return sw ? g('', content + swing(x, 0, sw, 4.2)) : content;
}

// Čepice s bambulí: 26×22, stojí na y = 22
function beanie() {
  return (
    path('M2 18 Q2 6 13 6 Q24 6 24 18Z', P.red) + path('M13 6 Q24 6 24 18 L13 18Z', P.redS) +
    rect(2.7, 12, 20.6, 1.8, P.wool) + rect(13, 12, 10.3, 1.8, P.woolS) +
    rect(1, 17, 24, 5, P.wool, 1.5) + rect(13, 17, 12, 5, P.woolS) +
    c(13, 4.6, 4, P.wool) + path('M13 0.6 A4 4 0 0 1 13 8.6Z', P.woolS)
  );
}

// Dřevěné sáňky z boku: 48×20, stojí na y = 20
function sled() {
  return (
    rect(8, 10, 2.4, 8, P.woodS) + rect(22, 10, 2.4, 8, P.woodS) + rect(36, 10, 2.4, 8, P.woodS) +
    stroke('M2 18.6 L40 18.6 Q46.4 18.6 46.4 12.6 Q46.4 9.4 43.4 9.4', P.runner, 2) +
    rect(4, 7.4, 38, 3.4, P.wood, 1) + rect(23, 7.4, 19, 3.4, P.woodS) +
    line(14, 7.6, 14, 10.6, P.woodS, 0.6) + line(32, 7.6, 32, 10.6, '#8A5A2A', 0.6)
  );
}

function flake(cx, cy, r, color = P.snow, w = 1.2) {
  let s = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 2;
    s += line(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), color, w);
    const bx = cx + 0.58 * r * Math.cos(a);
    const by = cy + 0.58 * r * Math.sin(a);
    for (const dd of [-1, 1]) {
      const b = a + dd * 0.7;
      s += line(bx, by, bx + 0.34 * r * Math.cos(b), by + 0.34 * r * Math.sin(b), color, w * 0.85);
    }
  }
  return s;
}

export default {
  icon: { w: 48, h: 48, svg: at(8.5, 1.6, 0.86, snowman()) },
  left: {
    w: 96, h: 56,
    svg: at(4, 4, 1, snowman()) + at(44, 36, 1, sled()) + at(55, 24.2, 0.88, beanie()) + flake(76, 12, 6),
  },
  right: {
    w: 56, h: 56,
    svg: hangMitten(16, 8, false) + hangMitten(40, 16, true, 1, 4),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 114 Q70 104 150 112 T320 108 V128 H0Z', P.snow, ' opacity=".9"') +
      flake(150, 22, 8) + flake(196, 48, 5) + flake(264, 64, 6) + flake(108, 40, 4) +
      at(22, 24, 2, snowman()) +
      at(108, 92, 1.8, sled()) + at(128, 71, 1.5, beanie()) +
      hangMitten(222, 14, false, 1.45) + hangMitten(254, 26, true, 1.45, 3),
  },
};
