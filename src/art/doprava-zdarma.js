import { c, rect, path, stroke, at } from './_shapes.js';

const P = {
  green: '#1A7F45', greenS: '#136537', white: '#FFFFFF', window: '#BFE3F5',
  wheel: '#1F2A24', hub: '#C9D3CD', box: '#C99A5B', boxS: '#A97C42', tape: '#E9D2A6',
  pin: '#E4572E', pinS: '#C2401C', dark: '#0F3D24', road: '#2F4A3B', line: '#E3F3E8', light: '#FFD166',
};

// Dodávka jedoucí doprava, 52×31, kola na y = 31
export function van() {
  return (
    rect(0, 3, 35, 22, P.green, 2.5) +
    path('M33 9 H43 Q46 9 48 13 L51.5 19.5 V25 H33Z', P.green) +
    rect(0, 19.5, 51.5, 5.5, P.greenS) +
    rect(3, 9, 27, 3.2, P.white, 1.6) +
    path('M36.5 11.5 H42.5 Q44.6 11.5 46 14 L48.2 18 H36.5Z', P.window) +
    rect(49.6, 19.8, 2.2, 2.4, P.light, 0.6) +
    c(11, 26, 5, P.wheel) + c(11, 26, 2, P.hub) +
    c(41, 26, 5, P.wheel) + c(41, 26, 2, P.hub)
  );
}

// Čáry pohybu za dodávkou
const motion = (x, y, s = 1) =>
  stroke(`M${x} ${y + 7 * s} H${x + 8 * s} M${x - 5 * s} ${y + 13 * s} H${x + 6 * s} M${x + 1 * s} ${y + 19 * s} H${x + 8 * s}`, P.dark, 1.6 * s, ' opacity=".45"');

// Balík: x, spodek, šířka, výška
export function box(x, bottom, w, h) {
  const y = bottom - h;
  return (
    rect(x, y, w, h, P.box, 1) +
    rect(x + w * 0.62, y, w * 0.38, h, P.boxS, 1) + rect(x + w * 0.62, y, w * 0.2, h, P.boxS) +
    rect(x + w / 2 - 1.4, y, 2.8, h, P.tape) +
    rect(x + w * 0.12, y + h * 0.55, w * 0.22, h * 0.24, P.white, 0.6, ' opacity=".8"')
  );
}

// Špendlík mapy 16×22, špička v (8, 22)
export function pin() {
  return (
    path('M8 22 Q0 12.5 0 8 A8 8 0 0 1 16 8 Q16 12.5 8 22Z', P.pin) +
    path('M8 0 A8 8 0 0 1 16 8 Q16 12.5 8 22Z', P.pinS) +
    c(8, 8, 3, P.white)
  );
}

const route = (d, w = 1.5) => stroke(d, P.dark, w, ` stroke-dasharray="${w * 2} ${w * 2}" opacity=".55"`);

export default {
  icon: { w: 48, h: 48, svg: at(0.5, 13, 0.9, van()) },
  left: {
    w: 104, h: 56,
    svg: motion(4, 22) + at(16, 25, 1, van()) + box(72, 56, 18, 14) + box(90, 56, 12, 10) + box(75, 42, 13, 11),
  },
  right: { w: 56, h: 56, svg: route('M4 53 Q10 38 24 41 Q34 43 38 32') + at(30, 9, 1, pin()) },
  card: {
    w: 320, h: 128,
    svg:
      route('M8 46 Q60 14 120 30 T236 28', 1.8) +
      at(228, 6, 1.4, pin()) +
      rect(0, 112, 320, 16, P.road) +
      stroke('M6 120 H316', P.line, 2, ' stroke-dasharray="14 12" opacity=".7"') +
      motion(40, 58, 1.8) +
      at(68, 53, 1.9, van()) +
      box(200, 112, 34, 26) + box(236, 112, 26, 20) + box(206, 86, 24, 19) + box(272, 112, 20, 15),
  },
};
