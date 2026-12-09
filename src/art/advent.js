import { c, el, rect, path, line, g, at, star, swing, flicker } from './_shapes.js';
import { adventWeek } from '../dates.js';

const P = {
  green: '#2F7A4A', greenD: '#225C37', greenL: '#4C9A63',
  purple: '#7B4BA0', purpleS: '#5E3780', pink: '#E58FB6', pinkS: '#C66F98',
  flame: '#F5C04A', flameIn: '#FFF3C4', red: '#D6293E', gold: '#F5C04A', string: '#C1C7D6',
};

// Svíčka: x = střed, base = spodek, h = výška
function candle(x, base, h, body, shade, lit, delay) {
  const top = base - h;
  let s = rect(x - 3, top, 6, h, body) + rect(x, top, 3, h, shade);
  if (lit) {
    s +=
      g(`translate(${x} ${top - 1})`,
        g('', path('M0 -9 Q3.4 -4 0 0 Q-3.4 -4 0 -9Z', P.flame) + path('M0 -5 Q1.5 -2.5 0 0 Q-1.5 -2.5 0 -5Z', P.flameIn) + flicker(1.3, delay)));
  } else {
    s += line(x, top, x, top - 3, '#2B2B2B', 1.4);
  }
  return s;
}

// Věnec 64×40 (stojí na y = 40). lit = počet hořících svíček.
export function wreath(lit) {
  const ring = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const back = path(ring(32, 31, 30, 8.5) + ring(32, 31, 17, 3.6), P.green, ' fill-rule="evenodd"');
  const leaves = [];
  const pts = [[4, 32], [9, 36], [16, 38.5], [24, 39.5], [33, 39.8], [42, 39.3], [50, 38], [57, 35.5], [61, 31]];
  pts.forEach(([x, y], i) => {
    leaves.push(el(x, y - 1, 5, 2.6, i % 2 ? P.greenD : P.greenL, i % 2 ? 18 : -18));
  });
  // pořadí zapalování: 1. fialová, 2. fialová, 3. růžová, 4. fialová
  const cs = [
    [12, 33, 15, P.purple, P.purpleS, 1],
    [25, 27, 15, P.purple, P.purpleS, 2],
    [39, 27, 15, P.pink, P.pinkS, 3],
    [52, 33, 15, P.purple, P.purpleS, 4],
  ];
  const candles = cs.map(([x, b, h, col, sh, order]) => candle(x, b, h, col, sh, order <= lit, order * 0.37)).join('');
  return (
    back +
    candles +
    leaves.join('') +
    c(20, 37, 1.8, P.red) + c(23, 38.5, 1.6, P.red) + c(44, 38.5, 1.7, P.red) + c(47, 37, 1.6, P.red) +
    el(29, 38, 4, 2.4, P.red, 25) + el(35, 38, 4, 2.4, P.red, -25) + c(32, 38, 1.8, '#A81E30')
  );
}

function hangingStar(x, len, R, sw = 0) {
  const content = line(x, 0, x, len, P.string, 1, ' opacity=".6"') + star(x, len + R, R, R * 0.45, P.gold) + star(x, len + R, R * 0.5, R * 0.22, P.flameIn);
  return sw ? g('', content + swing(x, 0, sw, 4.4)) : content;
}

export default (ctx = {}) => {
  const lit = Math.max(1, ctx.date ? adventWeek(ctx.date) : 1);
  const w = wreath(lit);
  return {
    icon: { w: 48, h: 48, svg: at(0.5, 13, 0.73, w) },
    left: { w: 76, h: 56, svg: at(6, 16, 1, w) },
    right: { w: 60, h: 56, svg: hangingStar(14, 10, 8, 4) + hangingStar(40, 4, 6) },
    card: {
      w: 320, h: 128,
      svg: at(84, 34, 2.35, w) + hangingStar(36, 18, 12, 3) + hangingStar(272, 10, 10, 4) + hangingStar(300, 30, 7),
    },
  };
};
