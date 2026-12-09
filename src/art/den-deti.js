import { c, el, rect, poly, path, line, stroke, g, at, star, swing, spin } from './_shapes.js';

const P = {
  red: '#E63946', redT: '#F06A74', redS: '#B92A35',
  yellow: '#FFD23F', yellowT: '#FFE27A', yellowS: '#E0A91E',
  green: '#2BB673', greenT: '#5FD49A', greenS: '#1F8E58',
  blue: '#3A6FE0', blueT: '#6E95F0', blueS: '#2A52B0',
  orange: '#FF6B1A', orangeS: '#D9520A', pink: '#E6397A', pinkS: '#BD2760',
  string: '#35597A', stick: '#8A6A4A', white: '#FFFFFF', grass: '#7CC36B',
};

const n = (v) => Math.round(v * 10) / 10;

// Balónek se středem (x, y), velikost s, provázek k bodu (ax, ay)
function balloon(x, y, s, col, sh, ax, ay) {
  const kx = x, ky = y + 9.6 * s;
  return (
    stroke(`M${n(kx)} ${n(ky)} Q${n(kx + (ax - kx) * 0.2 + 3)} ${n((ky + ay) / 2)} ${ax} ${ay}`, P.string, 0.8) +
    el(x, y, 6.5 * s, 8 * s, col) +
    path(`M${n(x)} ${n(y - 8 * s)} A${n(6.5 * s)} ${n(8 * s)} 0 0 1 ${n(x)} ${n(y + 8 * s)} A${n(3.8 * s)} ${n(8 * s)} 0 0 0 ${n(x)} ${n(y - 8 * s)}Z`, sh) +
    el(x - 2.5 * s, y - 3.6 * s, 1.2 * s, 2.1 * s, '#FFFFFF', 20, ' opacity=".55"') +
    poly(`${n(x - 1.5 * s)},${n(ky)} ${n(x + 1.5 * s)},${n(ky)} ${n(x)},${n(y + 7.6 * s)}`, sh)
  );
}

function bunch(ax, ay, list, sw = 3) {
  const body = list.map(([x, y, s, col, sh]) => balloon(x, y, s, col, sh, ax, ay)).join('');
  return g('', body + swing(ax, ay, sw, 5));
}

// Větrník: střed (0, 0), poloměr r, tyčka dolů do výšky h
function pinwheel(r, h, anim = true) {
  const cols = [[P.red, P.redS], [P.yellow, P.yellowS], [P.blue, P.blueS], [P.green, P.greenS]];
  const blade = (col, sh) =>
    path(`M0 0 L0 ${-r} C${n(r * 0.35)} ${n(-r * 0.95)} ${n(r * 0.78)} ${n(-r * 0.7)} ${n(r * 0.58)} ${n(-r * 0.12)}Z`, col) +
    path(`M0 0 L${n(r * 0.58)} ${n(-r * 0.12)} L${n(r * 0.22)} ${n(-r * 0.48)}Z`, sh);
  const blades = cols.map(([col, sh], i) => g(`rotate(${i * 90})`, blade(col, sh))).join('');
  return (
    line(0, 0, 0, h, P.stick, 2) +
    g('', blades + (anim ? spin(0, 0, 5) : '')) +
    c(0, 0, 1.8, P.white) + c(0, 0, 0.8, P.stick)
  );
}

// Kostka v kosoúhlém pohledu: levý dolní roh (x, bottom), hrana a
function cube(x, bottom, a, f, t, sd, sym) {
  const y = bottom - a;
  const d = a * 0.3;
  const cx = x + a / 2, cy = y + a / 2;
  let mark = '';
  if (sym === 'star') mark = star(cx, cy, a * 0.3, a * 0.13, P.white);
  else if (sym === 'heart') mark = path(`M${n(cx)} ${n(cy + a * 0.26)} C${n(cx - a * 0.5)} ${n(cy - a * 0.06)} ${n(cx - a * 0.2)} ${n(cy - a * 0.42)} ${n(cx)} ${n(cy - a * 0.14)} C${n(cx + a * 0.2)} ${n(cy - a * 0.42)} ${n(cx + a * 0.5)} ${n(cy - a * 0.06)} ${n(cx)} ${n(cy + a * 0.26)}Z`, P.white);
  else if (sym === 'tri') mark = poly(`${n(cx)},${n(cy - a * 0.26)} ${n(cx + a * 0.28)},${n(cy + a * 0.22)} ${n(cx - a * 0.28)},${n(cy + a * 0.22)}`, P.white);
  else mark = c(cx, cy, a * 0.2, P.white);
  return (
    poly(`${n(x)},${n(y)} ${n(x + d)},${n(y - d)} ${n(x + a + d)},${n(y - d)} ${n(x + a)},${n(y)}`, t) +
    poly(`${n(x + a)},${n(y)} ${n(x + a + d)},${n(y - d)} ${n(x + a + d)},${n(bottom - d)} ${n(x + a)},${n(bottom)}`, sd) +
    rect(x, y, a, a, f) + mark
  );
}

function cubes(s = 1) {
  return at(0, 0, s,
    cube(0, 0, 14, P.red, P.redT, P.redS, 'star') +
    cube(18, 0, 14, P.blue, P.blueT, P.blueS, 'tri') +
    cube(9, -14, 14, P.yellow, P.yellowT, P.yellowS, 'heart'));
}

// Lízátko: bonbon ve (0, 0), tyčka do výšky h
function lollipop(h) {
  return (
    line(0, 0, 0, h, P.white, 1.8) +
    c(0, 0, 7, P.pink) + path('M0 -7 A7 7 0 0 1 0 7 A4.6 7 0 0 0 0 -7Z', P.pinkS) +
    stroke('M0 0 A1.2 1.2 0 0 1 2.4 0 A2.4 2.4 0 0 1 -2.4 0 A3.6 3.6 0 0 1 4.8 0 A4.8 4.8 0 0 1 -4.8 0 A5.8 5.8 0 0 1 6.8 0', P.white, 1.3)
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(24, 20, 1, pinwheel(15, 27, false)) },
  left: {
    w: 100, h: 56,
    svg: at(4, 56, 1, cubes()) + at(62, 20, 1, pinwheel(12, 36)) + at(88, 27, 1, lollipop(29)),
  },
  right: {
    w: 64, h: 56,
    svg: bunch(30, 56, [
      [18, 17, 0.95, P.red, P.redS],
      [46, 19, 0.95, P.green, P.greenS],
      [32, 11, 1, P.yellow, P.yellowS],
    ]),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 116 Q80 107 160 113 T320 110 V128 H0Z', P.grass, ' opacity=".55"') +
      bunch(52, 126, [
        [26, 44, 1.6, P.red, P.redS],
        [76, 46, 1.6, P.green, P.greenS],
        [40, 70, 1.4, P.orange, P.orangeS],
        [52, 28, 1.7, P.yellow, P.yellowS],
        [66, 66, 1.4, P.blue, P.blueS],
      ], 2) +
      at(112, 128, 1.75, cubes()) +
      at(210, 50, 1, pinwheel(22, 78)) +
      at(262, 78, 1.5, lollipop(33)),
  },
};
