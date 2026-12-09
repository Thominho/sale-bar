import { c, el, rect, path, line, g, at, swing } from './_shapes.js';

const P = {
  red: '#F04A2E', redS: '#CC3220', gold: '#F5C242', goldS: '#D29A22', goldL: '#FFE7A3',
  orange: '#F89B1C', orangeS: '#DC7412', leaf: '#3FA052', leafS: '#2C7A3B', stem: '#6B4A1E',
  env: '#E8372B', envS: '#C4271F', flap: '#A51A15', cracker: '#E8372B', crackerS: '#B9231B',
  dish: '#F5C242', dishS: '#C99220', white: '#FFFFFF', ground: '#5A0A0C',
};

const n = (v) => Math.round(v * 10) / 10;

// Pravá stinná půlka kulatého tvaru (srpek)
const shade = (x, y, rx, ry, k, fill) =>
  path(`M${n(x)} ${n(y - ry)} A${n(rx)} ${n(ry)} 0 0 1 ${n(x)} ${n(y + ry)} A${n(rx * k)} ${n(ry)} 0 0 0 ${n(x)} ${n(y - ry)}Z`, fill);

// Zlatý střapec, nahoře v (x, y), délka len
function tassel(x, y, len, w = 2.4) {
  return (
    c(x, y + 1.2, w * 0.6, P.gold) +
    path(`M${n(x - w * 0.45)} ${n(y + 2)} L${n(x + w * 0.45)} ${n(y + 2)} L${n(x + w)} ${n(y + len)} L${n(x - w)} ${n(y + len)}Z`, P.gold) +
    path(`M${n(x)} ${n(y + 2)} L${n(x + w * 0.45)} ${n(y + 2)} L${n(x + w)} ${n(y + len)} L${n(x)} ${n(y + len)}Z`, P.goldS)
  );
}

// Papírová lucerna zavěšená v (x, 0): šňůra len, tělo rx × ry, pod ní střapec
export function lantern(x, len, rx, ry, sw = 0, begin = 0) {
  const capW = rx * 1.05, capH = Math.max(2.2, ry * 0.26);
  const top = len;
  const cy = top + capH + ry - 1;
  const bot = cy + ry - 1;
  const rib = (k) => el(x, cy, rx * k, ry - 0.3, 'none', 0, ` stroke="${P.gold}" stroke-width="${n(Math.max(0.7, rx * 0.06))}" opacity=".55"`);
  const content =
    line(x, 0, x, top + 1, P.gold, 1, ' opacity=".8"') +
    el(x, cy, rx, ry, P.red) +
    shade(x, cy, rx, ry, 0.5, P.redS) +
    rib(0.38) + rib(0.75) +
    el(x - rx * 0.5, cy - ry * 0.38, rx * 0.12, ry * 0.26, P.white, 15, ' opacity=".5"') +
    rect(x - capW / 2, top, capW, capH, P.gold, 0.6) + rect(x + capW * 0.1, top, capW * 0.4, capH, P.goldS, 0.6) +
    rect(x - capW / 2, bot, capW, capH, P.gold, 0.6) + rect(x + capW * 0.1, bot, capW * 0.4, capH, P.goldS, 0.6) +
    tassel(x, bot + capH - 0.4, ry * 1.25, Math.max(1.8, rx * 0.2));
  return sw ? g('', content + swing(x, 0, sw, 4.6, begin)) : content;
}

// Mandarinka se středem (x, y), poloměr r; lístky: 0 = žádné, 1 = jeden, 2 = dva
export function mandarin(x, y, r, leaves = 2) {
  return (
    el(x, y, r, r * 0.92, P.orange) +
    shade(x, y, r, r * 0.92, 0.5, P.orangeS) +
    c(x - r * 0.42, y - r * 0.36, r * 0.2, P.white, ' opacity=".5"') +
    (leaves ? el(x + r * 0.5, y - r * 1.02, r * 0.6, r * 0.26, P.leaf, -24) : '') +
    (leaves > 1 ? el(x - r * 0.34, y - r * 1.04, r * 0.5, r * 0.22, P.leafS, 32) : '') +
    c(x, y - r * 0.88, r * 0.13, P.stem)
  );
}

// Červená obálka se zlatou mincí: levý dolní roh (x, bottom), w × h
export function envelope(x, bottom, w, h) {
  const y = bottom - h;
  const fy = y + h * 0.4;
  const cr = w * 0.19;
  return (
    rect(x, y, w, h, P.env, 1.2) +
    rect(x + w * 0.56, y, w * 0.44, h, P.envS, 1.2) + rect(x + w * 0.56, y, w * 0.2, h, P.envS) +
    path(`M${n(x)} ${n(y + 1)} Q${n(x)} ${n(y)} ${n(x + 1.2)} ${n(y)} L${n(x + w - 1.2)} ${n(y)} Q${n(x + w)} ${n(y)} ${n(x + w)} ${n(y + 1)} L${n(x + w / 2)} ${n(fy)}Z`, P.flap) +
    c(x + w / 2, fy, cr, P.gold) +
    path(`M${n(x + w / 2)} ${n(fy - cr)} A${n(cr)} ${n(cr)} 0 0 1 ${n(x + w / 2)} ${n(fy + cr)}Z`, P.goldS) +
    rect(x + w / 2 - cr * 0.36, fy - cr * 0.36, cr * 0.72, cr * 0.72, P.flap) +
    rect(x + w * 0.14, bottom - h * 0.16, w * 0.72, Math.max(0.8, h * 0.035), P.gold, 0, ' opacity=".8"')
  );
}

// Šňůra petard zavěšená v (x, 0): levels pater po dvou petardách, dole střapec
export function firecrackers(x, levels, s = 1, sw = 0) {
  const step = 6.6 * s;
  const len = 8 * s, w = 3.6 * s;
  const cracker = (y, a) =>
    g(`rotate(${a} ${n(x)} ${n(y)})`,
      rect(x - w / 2, y, w, len, P.cracker) + rect(x, y, w / 2, len, P.crackerS) +
      rect(x - w / 2, y + len - 1.4 * s, w, 1.4 * s, P.gold) +
      line(x, y + len, x, y + len + 1.8 * s, P.goldL, 0.8 * s));
  let out = line(x, 0, x, 6 * s + levels * step, P.gold, 1.2 * s);
  for (let i = 0; i < levels; i++) {
    const y = 5 * s + i * step;
    out += cracker(y, 66) + cracker(y + step * 0.45, -66);
  }
  out += tassel(x, 5 * s + levels * step, 9 * s, 2 * s);
  return sw ? g('', out + swing(x, 0, sw, 5.2, 0.8)) : out;
}

// Zlatá mísa s pyramidou mandarinek; střed x, dno na y = bottom
function dish(x, bottom, s = 1) {
  return at(x, bottom, s,
    mandarin(-9.5, -10.5, 8.6, 0) + mandarin(9.5, -10.5, 8.6, 1) + mandarin(0, -24, 8.2, 2) +
    path('M-21 -4 L21 -4 Q19 0 14 0 L-14 0 Q-19 0 -21 -4Z', P.dish) +
    path('M4 -4 L21 -4 Q19 0 14 0 L4 0Z', P.dishS));
}

export default {
  icon: { w: 48, h: 48, svg: lantern(24, 1, 15.5, 12.4) },
  left: {
    w: 100, h: 56,
    svg:
      g('rotate(-10 20 56)', envelope(8, 56, 19, 28)) + envelope(22, 56, 17, 25) +
      dish(70, 56, 1),
  },
  right: {
    w: 70, h: 56,
    svg: firecrackers(14, 5, 1, 2) + lantern(46, 4, 11.5, 9.2, 3),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q80 112 160 116 T320 114 V128 H0Z', P.ground, ' opacity=".35"') +
      lantern(50, 12, 21, 17, 2) +
      lantern(92, 0, 13, 10.5) +
      lantern(246, 4, 18, 14.5, 3, 1.2) +
      firecrackers(284, 8, 1.15) +
      g('rotate(-9 112 125)', envelope(96, 125, 24, 35)) + envelope(116, 127, 22, 32) +
      dish(174, 127, 1.65) +
      mandarin(226, 115, 11, 2) + mandarin(246, 119, 8, 0),
  },
};
