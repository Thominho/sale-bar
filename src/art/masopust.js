import { c, el, rect, path, stroke, g, at, swing } from './_shapes.js';

const P = {
  red: '#F2545B', redS: '#CF3A43', yellow: '#F7C548', yellowS: '#DDA52A',
  blue: '#5BC0EB', blueS: '#3B9DCB', green: '#9BC53D', greenS: '#7BA52A', pink: '#F48BC0', pinkS: '#D96BA2',
  paper: '#FFF3DA', paperS: '#E3D3B2', hat: '#FFF3DA', hatS: '#E3D3B2',
  dough: '#DE9A45', doughS: '#BB7630', belt: '#F2D29A', sugar: '#FFFFFF',
  plate: '#E6E4F4', plateS: '#BFBCDB', string: '#C9C6E8',
};

const n = (v) => Math.round(v * 10) / 10;
const FLOWERS = [[P.red, P.redS], [P.yellow, P.yellowS], [P.blue, P.blueS], [P.green, P.greenS], [P.pink, P.pinkS]];

// Papírový květ: pět kulatých okvětních lístků a střed
function flower(x, y, R, col, mid, rot = 0) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = ((rot + i * 72 - 90) * Math.PI) / 180;
    s += c(x + R * 0.52 * Math.cos(a), y + R * 0.52 * Math.sin(a), R * 0.5, col);
  }
  return s + c(x, y, R * 0.34, mid);
}

// Masopustní klobouk: vysoký válec pokrytý papírovými květy, vzadu dlouhé stuhy.
// Střed dole v (0, 0), výška asi 46.
export function hat() {
  const ribbons = [
    [-9, -40, -20, 0, P.red], [-6, -41, -15, 2, P.yellow], [-3, -41, -10, 1, P.blue],
    [9, -40, 20, 0, P.green], [6, -41, 15, 2, P.pink], [3, -41, 10, 1, P.yellow],
  ]
    .map(([x0, y0, x1, y1, col]) => {
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      const d = x1 > 0 ? 1 : -1;
      return stroke(`M${x0} ${y0} Q${n(mx + d * 6)} ${n(my - 6)} ${n(mx)} ${n(my)} T${x1} ${y1}`, col, 2.3);
    })
    .join('');
  let flowers = '';
  let k = 0;
  const rows = [[-11, [-6, 0.6, 6.6]], [-18.6, [-6.6, 0, 7]], [-26.2, [-7.2, 0.4, 7.6]], [-33.8, [-7.8, -0.4, 7.9]]];
  rows.forEach(([y, xs], r) => {
    xs.forEach((x) => {
      const [col, sh] = FLOWERS[k++ % FLOWERS.length];
      flowers += x > 5 ? flower(x, y, 4.6, sh, P.paperS, r * 17 + x * 3) : flower(x, y, 4.6, col, sh, r * 17 + x * 3);
    });
  });
  const crown =
    flower(-7.6, -41, 4.4, P.green, P.greenS, 10) + flower(0.2, -41.8, 4.6, P.red, P.redS, 40) +
    flower(8, -41.2, 4.2, P.blueS, P.paperS, 30);
  return (
    ribbons +
    path('M-10.6 0 L-13 -41 L13 -41 L10.6 0Z', P.hat) +
    path('M4 0 L4.6 -41 L13 -41 L10.6 0Z', P.hatS) +
    el(0, -41, 13, 2.4, P.hatS) +
    flowers +
    crown +
    path('M-11 -5.4 L11 -5.4 L10.6 0 Q0 1.6 -10.6 0Z', P.red) + path('M4 -5.4 L11 -5.4 L10.6 0 Q8 0.9 4 1Z', P.redS) +
    rect(-11.1, -6.6, 22.2, 1.6, P.yellow) + rect(4, -6.6, 7.1, 1.6, P.yellowS)
  );
}

// Kobliha se středem (x, y), poloměr r: zlatohnědá kulička se světlým proužkem, pocukrovaná
export function kobliha(x, y, r) {
  const ry = r * 0.84;
  const sy = y - ry * 0.42;
  return (
    el(x, y, r, ry, P.dough) +
    path(`M${n(x)} ${n(y - ry)} A${n(r)} ${n(ry)} 0 0 1 ${n(x)} ${n(y + ry)} A${n(r * 0.5)} ${n(ry)} 0 0 0 ${n(x)} ${n(y + -ry)}Z`, P.doughS) +
    path(`M${n(x - r * 0.99)} ${n(y + ry * 0.12)} Q${n(x)} ${n(y + ry * 0.42)} ${n(x + r * 0.99)} ${n(y + ry * 0.12)} L${n(x + r * 0.97)} ${n(y + ry * 0.3)} Q${n(x)} ${n(y + ry * 0.6)} ${n(x - r * 0.97)} ${n(y + ry * 0.3)}Z`, P.belt) +
    path(`M${n(x - r * 0.78)} ${n(sy)} Q${n(x - r * 0.62)} ${n(y - ry * 1.02)} ${n(x)} ${n(y - ry * 0.99)} Q${n(x + r * 0.62)} ${n(y - ry * 1.02)} ${n(x + r * 0.78)} ${n(sy)} Q${n(x + r * 0.5)} ${n(sy + ry * 0.2)} ${n(x + r * 0.26)} ${n(sy)} Q${n(x)} ${n(sy + ry * 0.24)} ${n(x - r * 0.28)} ${n(sy + 0.1)} Q${n(x - r * 0.52)} ${n(sy + ry * 0.22)} ${n(x - r * 0.78)} ${n(sy)}Z`, P.sugar, ' opacity=".88"') +
    c(x - r * 0.55, sy + ry * 0.32, r * 0.065, P.sugar, ' opacity=".8"') + c(x + r * 0.12, sy + ry * 0.4, r * 0.065, P.sugar, ' opacity=".8"') +
    c(x + r * 0.6, sy + ry * 0.26, r * 0.065, P.sugar, ' opacity=".7"')
  );
}

// Talířek se třemi koblihami, střed dole v (0, 0)
export function koblihy() {
  return (
    kobliha(-9, -8, 9) + kobliha(9, -8, 9) + kobliha(0, -19, 8.6) +
    path('M-20 -2 L20 -2 Q18 0.6 13 0.6 L-13 0.6 Q-18 0.6 -20 -2Z', P.plateS) +
    el(0, -2, 20, 1.8, P.plate)
  );
}

// Škraboška 30 × 13, střed (0, 0), s gumičkou
export function mask(col = P.red, sh = P.redS) {
  const outer = 'M-15 -1.5 Q-15 -7 -8 -7 Q-3 -7 0 -4 Q3 -7 8 -7 Q15 -7 15 -1.5 Q15 5.5 8 6 Q3 6.2 0 2.6 Q-3 6.2 -8 6 Q-15 5.5 -15 -1.5Z';
  const eyes = 'M-11.4 -0.8 Q-7.4 -5 -3.2 -0.8 Q-7.4 2.2 -11.4 -0.8Z M3.2 -0.8 Q7.4 -5 11.4 -0.8 Q7.4 2.2 3.2 -0.8Z';
  const right = 'M0 -4 Q3 -7 8 -7 Q15 -7 15 -1.5 Q15 5.5 8 6 Q3 6.2 0 2.6Z';
  return (
    stroke('M-14.6 -2 Q-19 -3 -21 1 Q-22 4 -19 5', P.string, 0.8) +
    stroke('M14.6 -2 Q19 -3 21 1 Q22 4 19 5', P.string, 0.8) +
    path(outer + eyes, col, ' fill-rule="evenodd"') +
    path(right + eyes, sh, ' fill-rule="evenodd"') +
    c(-8.6, -4.6, 0.9, P.paper, ' opacity=".7"')
  );
}

// Papírová serpentina visící z (x, 0)
function streamer(x, len, col, amp = 3.2, w = 2) {
  let d = `M${x} 0 q${amp} 3 0 6`;
  for (let y = 6; y < len; y += 6) d += ' t0 6';
  return stroke(d, col, w);
}

// Konfety: [x, y, barva, typ] – typ 0 = kolečko, jinak natočený obdélníček
const confetti = (list, s = 1) =>
  list.map(([x, y, col, t]) => (t ? rect(x - 2 * s, y - 0.8 * s, 4 * s, 1.6 * s, col, 0, ` transform="rotate(${t} ${x} ${y})"`) : c(x, y, 1.3 * s, col))).join('');

function streamers(x, s = 1, sw = 0) {
  const body = at(x, 0, s,
    streamer(0, 34, P.red) + streamer(8, 46, P.yellow, -3.2) + streamer(16, 28, P.blue) + streamer(24, 40, P.green, -3.2));
  return sw ? g('', body + swing(x + 12 * s, 0, sw, 5)) : body;
}

export default {
  icon: { w: 48, h: 48, svg: at(24, 47, 0.96, hat()) },
  left: {
    w: 100, h: 56,
    svg: at(24, 56, 1.05, hat()) + at(76, 56, 1.05, koblihy()),
  },
  right: {
    w: 60, h: 56,
    svg: streamers(14, 1, 2) + confetti([[6, 30, P.yellow, 0], [50, 14, P.red, 30], [46, 40, P.blue, 0], [6, 48, P.green, -40]]),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q80 111 160 116 T320 114 V128 H0Z', '#FFFFFF', ' opacity=".08"') +
      streamers(26, 1.5, 1.5) + at(250, 0, 1.3, streamer(0, 40, P.pink) + streamer(9, 56, P.blue, -3.2) + streamer(18, 34, P.yellow)) +
      at(128, 126, 2.05, hat()) +
      at(214, 126, 1.75, koblihy()) +
      at(70, 116, 1.5, g('rotate(-14)', mask())) +
      confetti([[78, 28, P.yellow, 20], [96, 60, P.red, 0], [176, 24, P.green, -30], [186, 66, P.blue, 0], [228, 36, P.red, 50], [292, 70, P.green, 0], [40, 84, P.blue, -20], [300, 96, P.yellow, 30]], 1.4),
  },
};
