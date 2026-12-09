import { c, el, rect, poly, path, line, stroke, g, at, star, swing, spin } from './_shapes.js';

const P = {
  gold: '#FFE066', goldS: '#FFC72C', goldL: '#FFF1B3', brown: '#4B2A0B', brownS: '#2B1600', white: '#FFFFFF', cream: '#FFE1A8',
  red: '#E8483B', redS: '#C2322A', teal: '#2A9D8F', string: '#2B1600',
};

const n = (v) => Math.round(v * 10) / 10;

// Pohár 32×42, stojí na y = 42
export function trophy() {
  return (
    stroke('M6 6 Q-0.4 6 -0.4 11.6 Q-0.4 17.4 7.4 19', P.gold, 2.6) +
    stroke('M26 6 Q32.4 6 32.4 11.6 Q32.4 17.4 24.6 19', P.goldS, 2.6) +
    path('M5 3 H27 V9 Q27 22 16 24 Q5 22 5 9Z', P.gold) +
    path('M16 3 H27 V9 Q27 22 16 24Z', P.goldS) +
    rect(3.6, 1, 24.8, 3.4, P.goldL, 1.2) + rect(16, 1, 12.4, 3.4, P.gold, 1.2) +
    el(9, 11, 1.6, 4.4, P.white, 0, ' opacity=".6"') +
    star(16, 12.4, 5, 2.1, P.white) +
    rect(14, 23, 4, 6, P.goldS) +
    el(16, 29.4, 5.6, 1.8, P.gold) +
    poly('8,31 24,31 26.4,42 5.6,42', P.brown) + poly('16,31 24,31 26.4,42 16,42', P.brownS) +
    rect(11.4, 34.4, 9.2, 3.8, P.gold, 0.8) + rect(16, 34.4, 4.6, 3.8, P.goldS, 0.8)
  );
}

// Kolo štěstí: střed (cx, cy), poloměr r, rotuje pomalu
export function wheel(cx, cy, r, anim = true) {
  const cols = [P.white, P.red, P.cream, P.teal, P.white, P.red, P.cream, P.teal];
  const k = cols.length;
  const ri = r - r * 0.14;
  let seg = '';
  for (let i = 0; i < k; i++) {
    const a1 = (i / k) * 2 * Math.PI;
    const a2 = ((i + 1) / k) * 2 * Math.PI;
    seg += path(
      `M${cx} ${cy} L${n(cx + ri * Math.cos(a1))} ${n(cy + ri * Math.sin(a1))} A${n(ri)} ${n(ri)} 0 0 1 ${n(cx + ri * Math.cos(a2))} ${n(cy + ri * Math.sin(a2))}Z`,
      cols[i],
    );
  }
  let bulbs = '';
  for (let i = 0; i < k; i++) {
    const a = (i / k) * 2 * Math.PI;
    bulbs += c(cx + (r - r * 0.07) * Math.cos(a), cy + (r - r * 0.07) * Math.sin(a), r * 0.045, P.gold);
  }
  const legs = poly(`${n(cx - r * 0.1)},${cy} ${n(cx + r * 0.1)},${cy} ${n(cx + r * 0.62)},${n(cy + r * 1.42)} ${n(cx - r * 0.62)},${n(cy + r * 1.42)}`, P.brownS);
  return (
    legs +
    rect(cx - r * 0.8, cy + r * 1.34, r * 1.6, r * 0.16, P.brownS, r * 0.06) +
    c(cx, cy, r, P.brown) +
    g('', seg + bulbs + (anim ? spin(cx, cy, 14) : '')) +
    c(cx, cy, r * 0.17, P.brownS) + c(cx, cy, r * 0.07, P.gold) +
    poly(`${n(cx - r * 0.16)},${n(cy - r - r * 0.12)} ${n(cx + r * 0.16)},${n(cy - r - r * 0.12)} ${cx},${n(cy - r + r * 0.2)}`, P.brownS) +
    c(cx, cy - r - r * 0.12, r * 0.08, P.brownS)
  );
}

// Los (vstupenka) 26×13 s výřezy na koncích, levý horní roh v (0, 0)
export function ticket(col = P.white, stub = P.cream, mark = P.red) {
  const body = 'M0 0 H26 V4.5 A2 2 0 0 0 26 8.5 V13 H0 V8.5 A2 2 0 0 0 0 4.5Z';
  return (
    path(body, col) +
    path('M19 0 H26 V4.5 A2 2 0 0 0 26 8.5 V13 H19Z', stub) +
    line(19, 1.6, 19, 11.4, P.brownS, 0.8, ' stroke-dasharray="1.2 1.6" opacity=".5"') +
    star(10.4, 6.5, 3.6, 1.6, mark) +
    c(22.6, 4.4, 0.8, P.brownS, ' opacity=".45"') + c(22.6, 6.5, 0.8, P.brownS, ' opacity=".45"') + c(22.6, 8.6, 0.8, P.brownS, ' opacity=".45"')
  );
}

// Dárek: x = levý okraj, bottom = spodek, w × h
function gift(x, bottom, w, h, body, shade, ribbon) {
  const y = bottom - h;
  const mid = x + w / 2;
  return (
    rect(x, y + 4, w, h - 4, body) + rect(x + w * 0.58, y + 4, w * 0.42, h - 4, shade) +
    rect(x - 1, y, w + 2, 4.5, body) + rect(x + w * 0.58, y, w * 0.42 + 1, 4.5, shade) +
    rect(mid - 1.5, y, 3, h, ribbon) +
    el(mid - 3.2, y - 1.6, 3.4, 2, ribbon, -25) + el(mid + 3.2, y - 1.6, 3.4, 2, ribbon, 25) + c(mid, y - 0.8, 1.6, ribbon)
  );
}

// Medaile na stuze zavěšená od y = 0: x středu, délka stuhy, poloměr
function medal(x, len, r, sw = 0) {
  const cy = len + r - 1;
  const content =
    poly(`${x - 9},0 ${x - 3},0 ${x + 1.6},${len + 1} ${x - 2.6},${len + 1}`, P.red) +
    poly(`${x + 3},0 ${x + 9},0 ${x + 2.6},${len + 1} ${x - 1.6},${len + 1}`, P.redS) +
    poly(`${x - 7},0 ${x - 5},0 ${x - 0.4},${len + 1} ${x - 1.6},${len + 1}`, P.white, ' opacity=".85"') +
    rect(x - 3.6, len - 1, 7.2, 3, P.goldS, 1) +
    c(x, cy, r, P.gold) + path(`M${x} ${cy - r} A${r} ${r} 0 0 1 ${x} ${cy + r}Z`, P.goldS) +
    c(x, cy, r * 0.7, P.goldS) + path(`M${x} ${cy - r * 0.7} A${r * 0.7} ${r * 0.7} 0 0 0 ${x} ${cy + r * 0.7}Z`, P.gold) +
    star(x, cy, r * 0.5, r * 0.22, P.white);
  return sw ? g('', content + swing(x, 0, sw, 4.2)) : content;
}

// Los zavěšený na provázku: x, délka, natočení
function hangingTicket(x, len, rot, s = 1, col, stub, mark, sw = 0) {
  const content =
    line(x, 0, x, len, P.string, 0.9, ' opacity=".45"') +
    g(`rotate(${rot} ${x} ${len})`, at(x - 3 * s, len - 1.4 * s, s, ticket(col, stub, mark))) +
    rect(x - 1.3, len - 1.6, 2.6, 3.6, P.brown, 0.6);
  return sw ? g('', content + swing(x, 0, sw, 4.6)) : content;
}

// Plovoucí los: střed (cx, cy), natočení
const floatTicket = (cx, cy, rot, s, col, stub, mark) =>
  g(`rotate(${rot} ${cx} ${cy})`, at(cx - 13 * s, cy - 6.5 * s, s, ticket(col, stub, mark)));

export default {
  icon: { w: 48, h: 48, svg: at(8.2, 2, 0.98, trophy()) + star(42, 8, 3.4, 1.4, P.white) + star(5, 14, 2.4, 1, P.white) },
  left: {
    w: 98, h: 56,
    svg: wheel(22, 24.5, 19.5) + at(48, 14.8, 0.98, trophy()) + floatTicket(87, 47, -18, 0.82, P.red, P.redS, P.white),
  },
  right: {
    w: 60, h: 56,
    svg: medal(18, 16, 9, 3) + hangingTicket(46, 6, 80, 0.9, P.white, P.cream, P.red),
  },
  card: {
    w: 320, h: 128,
    svg:
      rect(0, 122, 320, 6, P.brownS, 0, ' opacity=".1"') +
      wheel(84, 64, 40) +
      at(142, 36, 2.1, trophy()) +
      gift(222, 126, 36, 30, P.white, P.cream, P.red) + gift(262, 126, 22, 18, P.brown, P.brownS, P.gold) +
      floatTicket(236, 42, -14, 1.5, P.white, P.cream, P.red) + floatTicket(276, 66, 16, 1.3, P.red, P.redS, P.white) +
      star(136, 26, 4, 1.7, P.white) + star(222, 72, 3, 1.3, P.white) + star(296, 30, 3.4, 1.4, P.cream),
  },
};
