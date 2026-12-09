import { c, el, rect, poly, path, line, stroke, g, at } from './_shapes.js';

const P = {
  red: '#C8102E', redS: '#930A20', redL: '#E2384F',
  green: '#3E8E4F', greenS: '#2C6E3A', fern: '#79B865',
  pink: '#F08A9B', pinkS: '#D2627A', yellow: '#FFC94A', yellowS: '#E2A324',
  ribbon: '#C8102E', ribbonS: '#930A20',
};

const n = (v) => Math.round(v * 10) / 10;

// Body vějíře se zoubky (třepení karafiátu)
function fan(cx, cy, r1, r2, a0, a1, step) {
  const pts = [];
  let i = 0;
  for (let a = a0; a <= a1 + 0.01; a += step, i++) {
    const r = i % 2 ? r2 : r1;
    const rad = (a * Math.PI) / 180;
    pts.push(`${n(cx + r * Math.cos(rad))},${n(cy - r * Math.sin(rad))}`);
  }
  return pts;
}

// Hlava karafiátu s kalichem, střed hlavy kolem (0, 2), kalich končí na y = 13
function carnationHead() {
  return (
    poly([...fan(0, 3, 9.5, 7.6, 10, 170, 10), '-3,6.5', '3,6.5'].join(' '), P.red) +
    poly([...fan(0, 3, 9.5, 7.6, 10, 90, 10), '0,4.5', '3,6.5'].join(' '), P.redS) +
    poly([...fan(-1.5, 2.5, 6.4, 5, 95, 165, 10), '-1.5,3.5'].join(' '), P.redL) +
    poly('-3,5 3,5 2,13 -2,13', P.green) +
    poly('0,5 3,5 2,13 0,13', P.greenS)
  );
}

// Karafiát se stonkem dlouhým h (stonek končí na y = h)
function carnation(h, lean = 0, leaves = true) {
  const lx = n(lean);
  const ly = n(13 + (h - 13) * 0.55);
  return (
    stroke(`M${lx} ${h} Q${n(lean * 0.6)} ${n(h * 0.6)} 0 13`, P.green, 1.8) +
    (leaves
      ? stroke(`M${n(lean * 0.4)} ${ly} Q-5 ${n(ly - 4)} -8 ${n(ly - 9)}`, P.green, 1.5) +
        stroke(`M${n(lean * 0.4)} ${n(ly + 4)} Q5 ${n(ly)} 8 ${n(ly - 5)}`, P.greenS, 1.5)
      : '') +
    carnationHead()
  );
}

// Větvička asparágu: hlavní stonek a jemné lístky
function fern(x0, y0, x1, y1, bend) {
  const mx = (x0 + x1) / 2 + bend;
  const my = (y0 + y1) / 2;
  let s = stroke(`M${x0} ${y0} Q${n(mx)} ${n(my)} ${x1} ${y1}`, P.fern, 1);
  for (let t = 0.2; t <= 0.96; t += 0.09) {
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
    const len = 3.6 * (1.1 - t * 0.5);
    s += line(x, y, x - len, y - len * 0.6, P.fern, 0.9) + line(x, y, x + len * 0.7, y - len * 0.8, P.fern, 0.9);
  }
  return s;
}

// Celofán a mašle přes stonky (od y = top po y = bottom, střed x = 0)
function cellophane(top, bottom, half) {
  const zig = [];
  for (let i = 0; i <= 8; i++) zig.push(`${n(-half + (i * half) / 4)},${i % 2 ? top - 2.5 : top}`);
  return (
    poly(`${zig.join(' ')} 2.5,${bottom} -2.5,${bottom}`, '#FFFFFF', ' opacity=".5"') +
    line(-half, top, -2.5, bottom, '#FFFFFF', 1.1, ' opacity=".95"') +
    line(half, top, 2.5, bottom, '#FFFFFF', 1.1, ' opacity=".95"') +
    line(-half + 4, top + 3, -1, bottom - 4, '#FFFFFF', 1.4, ' opacity=".9"') +
    el(-3.4, bottom - 12, 3.6, 2, P.ribbon, 22) + el(3.4, bottom - 12, 3.6, 2, P.ribbonS, -22) +
    c(0, bottom - 12, 1.6, P.ribbonS) +
    stroke(`M-0.5 ${bottom - 11} Q-3 ${bottom - 6} -2 ${bottom - 2}`, P.ribbon, 1.4) +
    stroke(`M0.5 ${bottom - 11} Q3 ${bottom - 7} 3.5 ${bottom - 3}`, P.ribbonS, 1.4)
  );
}

// Klasika ke Dni žen: karafiát v celofánu s asparágem; dno na y = h
function single(h) {
  return fern(0, h - 6, -13, 6, -4) + fern(1, h - 8, 12, 12, 6) + carnation(h) + cellophane(16, h, 10);
}

// Kytička tří karafiátů; dno na y = h
function bouquet(h) {
  return (
    fern(0, h - 6, -17, 10, -6) + fern(1, h - 8, 16, 8, 6) +
    at(-12, 10, 1, g('rotate(-20)', carnation(h - 10, 2))) +
    at(12, 9, 1, g('rotate(19)', carnation(h - 9, -2))) +
    carnation(h) +
    cellophane(20, h, 13)
  );
}

// Tulipán: hlava kolem (0, 0), stonek končí na y = h
function tulip(h, fill, shade) {
  return (
    stroke(`M0 ${h} L0 4`, P.green, 1.8) +
    path(`M0 ${h} Q-7 ${h - 8} -5 ${h - 17} Q-1.5 ${h - 9} 0 ${h}Z`, P.green) +
    path('M-6 -1 Q-7 -9 -4.5 -10 L-2 -6 L0 -11 L2 -6 L4.5 -10 Q7 -9 6 -1 Q5 5 0 5 Q-5 5 -6 -1Z', fill) +
    path('M0 -11 L2 -6 L4.5 -10 Q7 -9 6 -1 Q5 5 0 5Z', shade)
  );
}

const petal = (x, y, r, fill) => el(x, y, 2.6, 1.4, fill, r);

export default {
  icon: {
    w: 48, h: 48,
    svg: at(24, 14, 1.75, path('M0 19 Q-6 16 -10 17 Q-6 13 0 17Z', P.green) + path('M0 19 Q6 16 10 17 Q6 13 0 17Z', P.greenS) + carnation(19, 0, false)),
  },
  left: { w: 64, h: 56, svg: at(30, 10, 1.15, single(40)) },
  right: {
    w: 56, h: 56,
    svg: at(16, 23, 1, tulip(33, P.yellow, P.yellowS)) + at(36, 29, 1, tulip(27, P.pink, P.pinkS)),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q80 111 160 116 T320 114 V128 H0Z', '#FFFFFF', ' opacity=".4"') +
      at(96, 22, 1.65, bouquet(64)) +
      at(196, 52, 1.6, tulip(47, P.yellow, P.yellowS)) +
      at(222, 64, 1.6, tulip(40, P.red, P.redS)) +
      at(246, 56, 1.6, tulip(45, P.pink, P.pinkS)) +
      petal(30, 120, 20, P.red) + petal(44, 123, -30, P.pink) + petal(160, 122, 40, P.red) + petal(290, 121, -15, P.pink),
  },
};
