import { c, el, rect, poly, path, line, stroke, g, at, star, swing } from './_shapes.js';

const P = {
  green: '#3FA66B', greenS: '#2E8556', trunk: '#7A4A2A',
  red: '#D6293E', redS: '#A81E30', gold: '#E8B64C', goldS: '#C2902C',
  cream: '#F7F1E3', creamS: '#D9CFB8', string: '#C9D6C9',
};

// Stromeček 40×52, stojí na y = 52
export function tree() {
  const tier = (top, bottom, half) =>
    poly(`20,${top} ${20 - half},${bottom} ${20 + half},${bottom}`, P.green) +
    poly(`20,${top} ${20 + half},${bottom} 20,${bottom}`, P.greenS);
  return (
    rect(17, 46, 6, 6, P.trunk) +
    tier(24, 48, 18) + tier(14, 37, 15) + tier(6, 26, 11) +
    stroke('M9 34 Q20 39 31 32', P.cream, 1.2, ' opacity=".8"') +
    stroke('M13 22 Q20 26 27 21', P.cream, 1.1, ' opacity=".8"') +
    c(12, 43, 2.1, P.red) + c(27, 42, 2.1, P.gold) + c(19, 45, 1.8, P.cream) + c(32, 45.5, 1.8, P.red) +
    c(15, 30, 1.9, P.gold) + c(24, 31, 1.9, P.red) +
    c(17, 18, 1.7, P.red) + c(23, 16, 1.5, P.gold) +
    star(20, 5.5, 5.5, 2.4, P.gold)
  );
}

// Dárek: x = levý okraj, bottom = spodek, w × h
export function gift(x, bottom, w, h, body, shade, ribbon) {
  const y = bottom - h;
  const mid = x + w / 2;
  return (
    rect(x, y + 4, w, h - 4, body) +
    rect(x + w * 0.58, y + 4, w * 0.42, h - 4, shade) +
    rect(x - 1, y, w + 2, 4.5, body) +
    rect(x + w * 0.58, y, w * 0.42 + 1, 4.5, shade) +
    rect(mid - 1.5, y, 3, h, ribbon) +
    el(mid - 3.2, y - 1.6, 3.4, 2, ribbon, -25) +
    el(mid + 3.2, y - 1.6, 3.4, 2, ribbon, 25) +
    c(mid, y - 0.8, 1.6, ribbon)
  );
}

// Zavěšená ozdoba: x, délka provázku, poloměr
export function bauble(x, len, r, body, band, sw = 0) {
  const cy = len + 3 + r;
  const content =
    line(x, 0, x, len + 1, P.string, 1, ' opacity=".7"') +
    rect(x - 2, len, 4, 3.2, P.gold, 0.6) +
    c(x, cy, r, body) +
    el(x, cy, r - 0.2, r * 0.22, band) +
    c(x - r * 0.38, cy - r * 0.4, r * 0.26, '#FFFFFF', ' opacity=".55"');
  return sw ? g('', content + swing(x, 0, sw, 4.2)) : content;
}

// Zvoneček
export function bell(x, len, sw = 0) {
  const y = len;
  const content =
    line(x, 0, x, y, P.string, 1, ' opacity=".7"') +
    path(`M${x - 7} ${y + 15} Q${x - 7} ${y + 3} ${x} ${y + 2} Q${x + 7} ${y + 3} ${x + 7} ${y + 15} L${x + 8.5} ${y + 17} L${x - 8.5} ${y + 17}Z`, P.gold) +
    path(`M${x} ${y + 2} Q${x + 7} ${y + 3} ${x + 7} ${y + 15} L${x + 8.5} ${y + 17} L${x} ${y + 17}Z`, P.goldS) +
    c(x, y + 18.5, 2, P.goldS) +
    el(x - 3.4, y + 1, 3.6, 2.1, P.red, 20) +
    el(x + 3.4, y + 1, 3.6, 2.1, P.red, -20) +
    c(x, y + 1.2, 1.6, P.redS);
  return sw ? g('', content + swing(x, 0, sw, 3.6, 0.6)) : content;
}

const gifts = (dx, bottom, s = 1) =>
  at(dx, bottom - 56 * s, s,
    gift(0, 56, 22, 18, P.red, P.redS, P.gold) +
    gift(4, 38, 14, 11, P.gold, P.goldS, P.red) +
    gift(25, 56, 17, 13, P.cream, P.creamS, P.red));

export default {
  icon: { w: 48, h: 48, svg: at(6.5, 0.5, 0.88, tree()) },
  left: { w: 104, h: 56, svg: at(8, 4, 1, tree()) + gifts(52, 56) },
  right: {
    w: 76, h: 56,
    svg: bauble(14, 16, 7, P.red, P.gold, 3) + bauble(36, 6, 5.5, P.gold, P.red) + bell(58, 10, 4),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q60 110 120 116 T240 113 T320 116 V128 H0Z', P.cream, ' opacity=".14"') +
      at(36, 24, 2, tree()) +
      gifts(128, 128, 1.45) +
      gift(8, 128, 22, 16, P.gold, P.goldS, P.red) +
      bauble(222, 22, 9, P.red, P.gold, 3) +
      bauble(252, 8, 7, P.gold, P.red) +
      bell(282, 18, 4) +
      bauble(306, 34, 6, P.cream, P.red, 2),
  },
};
