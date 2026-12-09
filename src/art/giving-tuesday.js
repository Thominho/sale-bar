import { c, el, rect, path, line, g, at, swing } from './_shapes.js';

const P = {
  kraft: '#D9A066', kraftS: '#B98148', red: '#E0465B', redS: '#B8324A', pink: '#F4A3AE', pinkS: '#E07F8D',
  teal: '#2A8C82', tealS: '#1F6E66', dark: '#0F3D3A', gold: '#F2B640', goldS: '#D39A26', goldD: '#B8801A',
  glass: '#FFFFFF', glassS: '#BFE0D7', label: '#FFF6E8', string: '#3F6965', white: '#FFFFFF', ground: '#FFFFFF',
};

const n = (v) => Math.round(v * 10) / 10;

// Srdce s tmavší pravou polovinou (střed cx, cy, šířka s); svisle zhruba -9,6k … +8k
function heart2(cx, cy, s, fill, shade, hl = false) {
  const k = s / 20;
  const p = (x, y) => `${n(cx + x * k)},${n(cy + y * k)}`;
  return (
    path(`M${p(0, 8)} C${p(-2, 6)} ${p(-10, 1)} ${p(-10, -4)} C${p(-10, -9)} ${p(-4, -11)} ${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`, fill) +
    path(`M${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`, shade) +
    (hl ? el(cx - 5 * k, cy - 5.5 * k, 2.2 * k, 1.3 * k, P.white, -35, ' opacity=".5"') : '')
  );
}

// Dárek se srdcem místo mašle: levý okraj x, spodek bottom, w × h, srdce velikosti hs
export function gift(x, bottom, w, h, body, shade, ribbon, hs = w * 0.62) {
  const y = bottom - h;
  const mid = x + w / 2;
  const k = hs / 20;
  return (
    rect(x, y + 4, w, h - 4, body) +
    rect(x + w * 0.58, y + 4, w * 0.42, h - 4, shade) +
    rect(x - 1, y, w + 2, 4.5, body) +
    rect(x + w * 0.58, y, w * 0.42 + 1, 4.5, shade) +
    rect(mid - 1.6, y, 3.2, h, ribbon) +
    rect(x - 1, y + 4.5, w + 2, 0.8, shade, 0, ' opacity=".6"') +
    heart2(mid, y - 8 * k + 1.2, hs, P.red, P.redS, true)
  );
}

// Mince z boku (leží), střed horní plochy (x, y)
const flat = (x, y) => rect(x - 5, y, 10, 1.8, P.goldD) + el(x, y, 5, 1.6, P.gold) + el(x + 1.4, y, 2.4, 0.7, P.goldS);

// Mince zepředu
const coin = (x, y, r) =>
  c(x, y, r, P.gold) + path(`M${n(x)} ${n(y - r)} A${r} ${r} 0 0 1 ${n(x)} ${n(y + r)}Z`, P.goldS) +
  c(x, y, r * 0.62, 'none', ` stroke="${P.goldD}" stroke-width="${n(r * 0.18)}" opacity=".55"`);

// Sloupek mincí, spodek uprostřed v (0, 0)
export const stack = (count) => {
  let s = '';
  for (let i = 0; i < count; i++) s += flat(i % 2 ? 0.5 : -0.4, -1.8 - i * 2);
  return s;
};

// Mince padající do štěrbiny (nad víčkem v (x, y))
const dropping = (x, y) =>
  g('',
    coin(x, y - 4, 3.4) +
    `<animateTransform attributeName="transform" type="translate" values="0 -5;0 -5;0 4" keyTimes="0;.35;1" dur="2.4s" repeatCount="indefinite"/>` +
    `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.3;.8;1" dur="2.4s" repeatCount="indefinite"/>`);

// Pokladnička (sklenice) 30×42, stojí na y = 42; anim = padající mince
export function jar(anim = false) {
  return (
    (anim ? dropping(15, 0) : '') +
    // sklo
    path('M3 8 H27 Q30 8 30 12 V38 Q30 42 26 42 H4 Q0 42 0 38 V12 Q0 8 3 8Z', P.glass, ' opacity=".85"') +
    rect(5.5, 5, 19, 3.5, P.glass, 0, ' opacity=".85"') +
    path('M20 8 H27 Q30 8 30 12 V38 Q30 42 26 42 H20Z', P.glassS, ' opacity=".45"') +
    // mince uvnitř
    flat(8, 38.4) + flat(8.6, 36.4) + flat(7.8, 34.4) + flat(21.5, 38.4) + flat(22, 36.4) +
    coin(15.2, 36.2, 4.2) + coin(23.4, 31.6, 3.4) + coin(7.4, 30.8, 3.2) + coin(15, 29.6, 3) +
    // stín a odlesk skla
    path('M26.4 8.4 Q30 8.6 30 12 V38 Q30 41.6 26.4 41.8 Q28.4 40 28.4 38 V12 Q28.4 10 26.4 8.4Z', P.glassS) +
    rect(2.6, 11.5, 1.8, 24, P.white, 0.9) +
    // štítek se srdcem
    rect(5.5, 13, 19, 12.5, P.label, 1.5) +
    rect(18, 13, 6.5, 12.5, '#F2E6D3', 0) +
    heart2(15, 19.8, 10.5, P.red, P.redS) +
    // víčko se štěrbinou
    rect(3.5, 0, 23, 5.6, P.teal, 1.2) +
    rect(17, 0, 9.5, 5.6, P.tealS, 0) +
    rect(9.5, 1.9, 11, 1.7, P.dark, 0.8)
  );
}

// Srdce zavěšené na provázku od horního okraje
function hanging(x, len, s, fill, shade, sw = 0) {
  const k = s / 20;
  const body = line(x, 0, x, len + 1, P.string, 1, ' opacity=".5"') + heart2(x, len + 9.6 * k, s, fill, shade, s > 14);
  return sw ? g('', body + swing(x, 0, sw, 4.4)) : body;
}

export default {
  icon: { w: 48, h: 48, svg: gift(8, 46, 32, 24, P.kraft, P.kraftS, P.red, 24) },
  left: {
    w: 100, h: 56,
    svg:
      at(4, 14, 1, jar(true)) +
      gift(40, 56, 30, 23, P.kraft, P.kraftS, P.red, 17) +
      gift(76, 56, 18, 14, P.teal, P.tealS, P.label, 11),
  },
  right: {
    w: 64, h: 56,
    svg:
      hanging(14, 14, 18, P.red, P.redS, 3) +
      hanging(35, 6, 12, P.pink, P.pinkS) +
      hanging(53, 19, 13, P.teal, P.tealS, 4),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q80 110 160 115 T320 112 V128 H0Z', P.ground, ' opacity=".6"') +
      hanging(24, 20, 16, P.pink, P.pinkS) + hanging(46, 8, 12, P.teal, P.tealS) +
      hanging(276, 12, 18, P.red, P.redS, 3) + hanging(300, 34, 12, P.pink, P.pinkS) +
      at(56, 119, 1.4, stack(5)) + at(74, 119, 1.4, stack(3)) +
      at(92, 44, 1.8, jar(true)) +
      gift(162, 120, 52, 42, P.kraft, P.kraftS, P.red, 30) +
      gift(226, 120, 30, 24, P.teal, P.tealS, P.label, 18),
  },
};
