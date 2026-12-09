import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  green: '#4E8F46', greenS: '#3A7034', stem: '#5C9A4E',
  pink: '#E0517F', pinkS: '#BC3A63', coral: '#F2795C', coralS: '#D35C41', yellow: '#FFC94A', yellowS: '#E1A423',
  white: '#FFF8F4', whiteS: '#E8D9D3', paper: '#FFFFFF', paperS: '#E3D7EA',
  ribbon: '#C2366F', ribbonS: '#962653',
  lilacL: '#C6A6E3', lilac: '#A27BCB', lilacD: '#7F58AB', twig: '#6B5040',
};

const n = (v) => Math.round(v * 10) / 10;

const HEAD = 'M-6 -1 Q-7 -9 -4.5 -10 L-2 -6 L0 -11 L2 -6 L4.5 -10 Q7 -9 6 -1 Q5 5 0 5 Q-5 5 -6 -1Z';
const HEAD_S = 'M0 -11 L2 -6 L4.5 -10 Q7 -9 6 -1 Q5 5 0 5Z';

// Kytice tulipánů v papíru, spodek na y = h, střed x = 0
function bouquet(h) {
  const heads = [
    [-9, 6, -16, P.coral, P.coralS],
    [9, 5, 15, P.yellow, P.yellowS],
    [-4, -1, -6, P.pink, P.pinkS],
    [5, -2, 7, P.white, P.whiteS],
    [0, 3, 0, P.pink, P.pinkS],
  ];
  let s = '';
  s += path(`M-3 ${h - 12} Q-14 ${h - 22} -15 ${h - 34} Q-8 ${h - 24} -1 ${h - 14}Z`, P.green);
  s += path(`M3 ${h - 12} Q14 ${h - 21} 15 ${h - 32} Q8 ${h - 23} 1 ${h - 14}Z`, P.greenS);
  heads.forEach(([x, y]) => { s += stroke(`M${x} ${y + 4} Q${n(x * 0.5)} ${n(h * 0.5)} 0 ${h - 4}`, P.stem, 1.6); });
  heads.forEach(([x, y, r, f, sh]) => { s += g(`translate(${x} ${y}) rotate(${r}) scale(.9)`, path(HEAD, f) + path(HEAD_S, sh)); });
  const top = n(h * 0.42);
  s +=
    poly(`-14,${top - 2} -7,${top + 1} 0,${top - 1} 0,${h} -3,${h}`, P.paper) +
    poly(`0,${top - 1} 7,${top + 1} 14,${top - 2} 3,${h} 0,${h}`, P.paperS) +
    el(-3.6, h - 9, 4, 2.2, P.ribbon, 22) + el(3.6, h - 9, 4, 2.2, P.ribbonS, -22) + c(0, h - 9, 1.8, P.ribbonS) +
    stroke(`M-0.6 ${h - 8} Q-3.4 ${h - 4} -2.4 ${h - 0.5}`, P.ribbon, 1.5) +
    stroke(`M0.6 ${h - 8} Q3.6 ${h - 5} 4.2 ${h - 1.4}`, P.ribbonS, 1.5);
  return s;
}

// Lata šeříku visící dolů: horní střed (cx, cy), délka len, šířka w
function lilacCluster(cx, cy, len, w) {
  const h = w / 2;
  let s =
    path(`M${n(cx - h)} ${cy} Q${n(cx - h)} ${n(cy + len * 0.62)} ${cx} ${cy + len} Q${n(cx + h)} ${n(cy + len * 0.62)} ${n(cx + h)} ${cy} Q${cx} ${cy - 2.4} ${n(cx - h)} ${cy}Z`, P.lilac) +
    path(`M${cx} ${cy - 1.2} Q${n(cx + h * 0.4)} ${cy - 1.6} ${n(cx + h)} ${cy} Q${n(cx + h)} ${n(cy + len * 0.62)} ${cx} ${cy + len}Z`, P.lilacD);
  // drobné kvítky: pravidelná mřížka zúžená do kužele, světlé vlevo, tmavé vpravo
  for (let r = 0; r < len / 2.6; r++) {
    const t = (r * 2.6) / len;
    const half = h * (1 - t * t) * 0.8;
    const y = cy + 0.6 + r * 2.6;
    for (let x = -half + ((r % 2) * 1.3); x <= half; x += 2.6) {
      const col = x > 0.6 ? P.lilac : P.lilacL;
      s += c(cx + x, y, 0.95, col);
    }
  }
  // hrbolatý okraj laty
  for (let y = cy + 1; y < cy + len - 2; y += 2.4) {
    const t = (y - cy) / len;
    const half = h * (1 - Math.pow(t, 1.7)) * 0.98;
    s += c(cx - half, y, 1.4, P.lilac) + c(cx + half, y, 1.4, P.lilacD);
  }
  return s;
}

// Větvička šeříku od horní hrany: začíná v (0, 0) a padá doleva
function lilacBranch() {
  return (
    stroke('M0 0 Q-4 10 -14 16 Q-22 20 -30 19', P.twig, 1.8) +
    path('M-10 15 Q-20 10 -22 4 Q-14 4 -10 15Z', P.green) +
    path('M-4 9 Q4 14 4 22 Q-3 18 -4 9Z', P.greenS) +
    lilacCluster(-14, 17, 22, 12) +
    lilacCluster(-30, 18, 16, 10)
  );
}

// Dárek: x = levý okraj, bottom = spodek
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

function heart2(cx, cy, s, fill, shade) {
  const k = s / 20;
  const p = (x, y) => `${n(cx + x * k)},${n(cy + y * k)}`;
  return (
    path(`M${p(0, 8)} C${p(-2, 6)} ${p(-10, 1)} ${p(-10, -4)} C${p(-10, -9)} ${p(-4, -11)} ${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`, fill) +
    path(`M${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`, shade)
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(24, 13, 0.917, bouquet(36)) },
  left: {
    w: 92, h: 56,
    svg: at(28, 14, 1, bouquet(42)) + gift(54, 56, 20, 16, P.ribbon, P.ribbonS, P.paper) + heart2(82, 46, 12, P.pink, P.pinkS),
  },
  right: {
    w: 64, h: 56,
    svg: at(56, 0, 1, g('', lilacBranch() + swing(0, 0, 2.5, 4.8))),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 117 Q80 109 160 115 T320 112 V128 H0Z', '#FFFFFF', ' opacity=".45"') +
      at(96, 0, 1.6, lilacBranch()) +
      at(150, 33, 1.75, bouquet(54)) +
      gift(196, 128, 34, 26, P.ribbon, P.ribbonS, P.paper) +
      gift(234, 128, 22, 17, P.yellow, P.yellowS, P.ribbon) +
      heart2(272, 112, 22, P.pink, P.pinkS) + heart2(70, 116, 14, P.coral, P.coralS),
  },
};
