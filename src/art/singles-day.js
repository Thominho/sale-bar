import { rect, poly, path, stroke, at, heart } from './_shapes.js';

const P = {
  white: '#FFFFFF', whiteS: '#F2D5DC', shadow: '#A80B2B',
  yellow: '#FFE14A', yellowS: '#E8C52F', handle: '#7A0A22', heart: '#E5173F',
};

const round = (fill) => ` stroke="${fill}" stroke-width="1.6" stroke-linejoin="round"`;
const one = (x, y, fill) => {
  const pts = [[3.5, 0], [9.5, 0], [9.5, 30], [3.5, 30], [3.5, 7], [0, 8.8], [0, 4.2]].map(([a, b]) => `${a + x},${b + y}`).join(' ');
  return poly(pts, fill, round(fill));
};
const dot = (x, y, fill) => rect(x, y + 23.5, 6.5, 6.5, fill, 1.6);

// „11.11“ s vystouplým stínem, 57×32
export function digits(fill = P.white) {
  const layer = (dx, dy, f) => one(dx, dy, f) + one(12 + dx, dy, f) + dot(24 + dx, dy, f) + one(34 + dx, dy, f) + one(46 + dx, dy, f);
  return layer(2.2, 2.2, P.shadow) + layer(0.5, 0.5, fill);
}

// Nákupní taška 22×28 se srdíčkem
export function bag(body = P.white, shade = P.whiteS, mark = P.heart) {
  return (
    stroke('M6.5 9 Q6.5 1 11 1 Q15.5 1 15.5 9', P.handle, 1.7) +
    poly('1,8 21,8 22,28 0,28', body) +
    poly('13,8 21,8 22,28 13,28', shade) +
    heart(11, 18.5, 8, mark)
  );
}

const confetti = (items) =>
  items.map(([x, y, rot, col]) => rect(x, y, 5, 2.4, col, 0.6, ` transform="rotate(${rot} ${x + 2.5} ${y + 1.2})"`)).join('');

export default {
  icon: { w: 48, h: 48, svg: at(2.8, 13, 0.73, digits()) },
  left: {
    w: 94, h: 56,
    svg: at(4, 11, 1.05, digits()) + at(68, 28, 1, bag(P.yellow, P.yellowS)),
  },
  right: {
    w: 52, h: 56,
    svg: at(4, 28, 1, bag()) + at(28, 36, 0.72, bag(P.yellow, P.yellowS)),
  },
  card: {
    w: 320, h: 128,
    svg:
      confetti([[18, 16, 30, P.yellow], [176, 22, -20, P.white], [214, 12, 50, P.yellow], [150, 96, 15, P.yellow], [258, 54, -35, P.white], [118, 112, 60, P.white], [298, 72, 20, P.yellow]]) +
      at(24, 26, 2.4, digits()) +
      at(186, 66.4, 2.2, bag()) +
      at(244, 77.6, 1.8, bag(P.yellow, P.yellowS)),
  },
};
