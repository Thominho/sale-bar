import { c, el, rect, poly, path, stroke, g, at, heart, swing } from './_shapes.js';
import { cheers } from './silvestr.js';

const P = {
  pink: '#F4A7B9', pinkS: '#E2879D', snout: '#EE97AC', nostril: '#B5566F', blush: '#F07C97', hoof: '#C9687F',
  ink: '#16264D', gold: '#E8B43A', goldS: '#C9962A', clover: '#3BA55C', cloverS: '#2C8A49',
  glass: '#FFFFFF', glassS: '#C9D6EE', liquid: '#F2C14B', liquidS: '#D9A42E',
  blue: '#8FB0E8', coral: '#F28AA0',
};

// Čtyřlístek: střed, šířka lístku s
function clover(cx, cy, s) {
  const leaf = (a, col) => g(`rotate(${a} ${cx} ${cy})`, heart(cx, cy - s * 0.4, s, col));
  return leaf(0, P.clover) + leaf(270, P.clover) + leaf(90, P.cloverS) + leaf(180, P.cloverS) + c(cx, cy, s * 0.14, P.cloverS);
}

// Prasátko pro štěstí se čtyřlístkem v puse: 46×28, stojí na y = 28, kouká doleva
function pig() {
  const body =
    stroke('M34.5 13 q4 -1 3.4 -4.4 q-.6 -2.4 -2.8 -.8', P.pinkS, 1.4) +
    rect(16, 20, 4, 8, P.pinkS, 1) + rect(28, 20, 4, 8, P.pinkS, 1) +
    el(23, 16, 12, 9, P.pink) + path('M23 7 A12 9 0 0 1 23 25Z', P.pinkS) +
    rect(12, 21, 4, 7, P.pink, 1) + rect(24, 21, 4, 7, P.pinkS, 1) +
    rect(12, 26, 4, 2, P.hoof) + rect(24, 26, 4, 2, P.hoof) + rect(16, 26, 4, 2, P.hoof) + rect(28, 26, 4, 2, P.hoof) +
    poly('8,7 7,1 13,5', P.pink) +
    c(12, 14, 8, P.pink) +
    poly('14,6 17,1 18,8', P.pinkS) +
    el(5.6, 16, 3.4, 2.8, P.snout) + c(4.4, 16, 0.7, P.nostril) + c(6.8, 16, 0.7, P.nostril) +
    c(11.4, 11.6, 1.1, P.ink) + c(13.4, 17.4, 1.8, P.blush, ' opacity=".55"');
  return (
    stroke('M7 22 Q10 21.6 12.6 19.4', P.cloverS, 1.1) +
    at(7, 0, 1, body) +
    clover(6, 22.5, 5)
  );
}

// Podkova (otevřená nahoru, aby štěstí nevypadlo): 26×28, stojí na y = 28
function horseshoe() {
  return (
    path('M2 3 L2 15 A11 11 0 0 0 24 15 L24 3 L18 3 L18 15 A5 5 0 0 1 8 15 L8 3Z', P.gold) +
    path('M13 26 A11 11 0 0 0 24 15 L24 3 L18 3 L18 15 A5 5 0 0 1 13 20Z', P.goldS) +
    rect(1, 0.6, 8, 3, P.gold, 1) + rect(17, 0.6, 8, 3, P.goldS, 1) +
    c(5, 7, 0.9, P.ink) + c(5, 12, 0.9, P.ink) + c(7.3, 20.7, 0.9, P.ink) +
    c(21, 7, 0.9, P.ink) + c(21, 12, 0.9, P.ink) + c(18.7, 20.7, 0.9, P.ink)
  );
}

// Serpentýna visící z horního okraje
function streamer(x, len, color, sw = 0) {
  const turns = Math.max(1, Math.round(len / 9));
  let d = `M${x} 0`;
  for (let i = 0; i < turns; i++) d += ` q${i % 2 ? -6 : 6} 4.5 0 9`;
  const s = stroke(d, color, 2);
  return sw ? g('', s + swing(x, 0, sw, 4.6)) : s;
}

const glassColors = [P.glass, P.glassS, P.liquid, P.liquidS];
const confetti = (pts) => pts.map(([x, y, col, r]) => rect(x, y, 3, 1.6, col, 0.4, ` transform="rotate(${r} ${x} ${y})"`)).join('');

export default {
  icon: { w: 48, h: 48, svg: at(1.5, 10, 0.98, pig()) },
  left: {
    w: 92, h: 56,
    svg:
      streamer(10, 18, P.gold, 4) + streamer(30, 9, P.blue) +
      at(2, 25.2, 1.1, pig()) +
      at(62, 28, 1, horseshoe()) +
      streamer(78, 18, P.coral),
  },
  right: {
    w: 52, h: 56,
    svg: at(4, 10, 1, cheers(glassColors)),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 120 Q80 114 160 118 T320 116 V128 H0Z', '#FFFFFF', ' opacity=".7"') +
      streamer(26, 36, P.gold, 3) + streamer(60, 18, P.blue) + streamer(160, 27, P.coral) + streamer(244, 36, P.gold) +
      confetti([[100, 30, P.gold, 30], [120, 52, P.blue, -20], [206, 20, P.coral, 60], [270, 64, P.gold, -40], [86, 70, P.coral, 10]]) +
      at(16, 74.8, 1.9, horseshoe()) +
      at(82, 63.6, 2.3, pig()) +
      at(208, 64.6, 1.38, cheers(glassColors)),
  },
};
