import { c, rect, poly, path, stroke, line, g, at, spin } from './_shapes.js';

const P = {
  yellow: '#FFE14A', yellowS: '#F2C200', black: '#1A0A00', white: '#FFFFFF', whiteS: '#F0E2D8',
  red: '#E4002B', sand: '#FFD166', frame: '#5A2A0C', frameS: '#3F1D08',
};

// Blesk 24×44 se stínem
export function bolt() {
  const pts = (dx, dy) => [[15, 0], [2, 25], [11, 25], [7, 44], [22, 16], [13, 16], [18, 0]].map(([x, y]) => `${x + dx},${y + dy}`).join(' ');
  return (
    poly(pts(2.2, 2.2), P.black) +
    poly(pts(0, 0), P.yellow) +
    poly('13,16 22,16 7,44 11,25', P.yellowS) +
    stroke('M14.5 3 L6 21', P.white, 1.3, ' opacity=".6"')
  );
}

// Stopky 36×42 s ručičkou, která se točí
export function stopwatch(turning = true) {
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const r1 = i % 3 ? 11.6 : 10.4;
    ticks += `M${(18 + r1 * Math.sin(a)).toFixed(1)} ${(25 - r1 * Math.cos(a)).toFixed(1)} L${(18 + 12.8 * Math.sin(a)).toFixed(1)} ${(25 - 12.8 * Math.cos(a)).toFixed(1)}`;
  }
  return (
    rect(15, 0, 6, 5, P.black, 1) + rect(12.5, 3.4, 11, 3, P.black, 1.2) +
    rect(29, 6.5, 4.4, 5.4, P.black, 1.2, ' transform="rotate(40 31.2 9.2)"') +
    c(18, 25, 17, P.black) +
    c(18, 25, 14.2, P.whiteS) + c(17.4, 24.4, 13.5, P.white) +
    stroke(ticks, P.black, 1.1) +
    g('', line(18, 25, 18, 13.5, P.red, 1.8) + (turning ? spin(18, 25, 4) : '')) +
    c(18, 25, 2, P.black)
  );
}

// Přesýpací hodiny 24×36
export function hourglass() {
  return (
    path('M5 4 H19 Q19 13 13.2 18 Q19 23 19 32 H5 Q5 23 10.8 18 Q5 13 5 4Z', P.white, ' opacity=".5"') +
    path('M7.6 9 H16.4 Q15.4 14 12 16.6 Q8.6 14 7.6 9Z', P.sand) +
    line(12, 16.6, 12, 24.5, P.sand, 1) +
    path('M6.4 32 Q8 25 12 24 Q16 25 17.6 32Z', P.sand) +
    rect(2, 3, 2.4, 30, P.frameS) + rect(19.6, 3, 2.4, 30, P.frameS) +
    rect(0, 0, 24, 4.2, P.frame, 1.5) + rect(0, 31.8, 24, 4.2, P.frame, 1.5)
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(11, 1.5, 1, bolt()) },
  left: { w: 76, h: 56, svg: at(6, 5, 1, bolt()) + at(36, 14, 1, stopwatch()) },
  right: { w: 48, h: 56, svg: at(11, 16, 1.1, hourglass()) },
  card: {
    w: 320, h: 128,
    svg:
      stroke('M262 52 H300 M270 64 H310 M258 76 H292', P.white, 2.4, ' opacity=".35"') +
      at(26, 12, 2.3, bolt()) +
      at(104, 34, 2.2, stopwatch()) +
      at(204, 58, 1.9, hourglass()),
  },
};
