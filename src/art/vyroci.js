import { c, el, rect, poly, path, stroke, g, at, swing, flicker } from './_shapes.js';

const P = {
  cake: '#FF7A8A', cakeS: '#E25A6C', cream: '#FFF4E0', creamS: '#EAD9BC', plate: '#FFFFFF', plateS: '#BFE3E1',
  yellow: '#FFCF5C', yellowS: '#E0AE3A', coral: '#FF7A8A', coralS: '#E25A6C', white: '#FFFFFF', whiteS: '#DDE9E8',
  blue: '#7FD4FF', blueS: '#5BB8E6', flame: '#FFCF5C', flameIn: '#FFF3C4', string: '#FFFFFF',
};

function candle(x, top, color, shade, delay, lit) {
  return (
    rect(x - 1.4, top, 2.8, 9, color) + rect(x, top, 1.4, 9, shade) +
    (lit
      ? g(`translate(${x} ${top - 0.6})`,
        g('', path('M0 -6.4 Q2.5 -2.8 0 0 Q-2.5 -2.8 0 -6.4Z', P.flame) + path('M0 -3.4 Q1.1 -1.7 0 0 Q-1.1 -1.7 0 -3.4Z', P.flameIn) + flicker(1.3, delay)))
      : '')
  );
}

// Dvoupatrový dort se svíčkami 44×46, talíř na y = 46
export function cake(lit = true) {
  return (
    el(22, 44.6, 21.5, 2.4, P.plateS) + el(22, 43.8, 21, 1.9, P.plate) +
    rect(4, 30, 36, 14, P.cake) + rect(24, 30, 16, 14, P.cakeS) +
    path('M4 30 H40 V33 Q38 36 36 33 Q34 37 31 33 Q28 35.5 25 33 Q22 37 19 33 Q16 35.5 13 33 Q10 37 7 33 Q5 35 4 33Z', P.cream) +
    c(9, 39.6, 1, P.cream) + c(15.5, 40.4, 1, P.cream) + c(22, 39.6, 1, P.cream) + c(28.5, 40.4, 1, P.creamS) + c(35, 39.6, 1, P.creamS) +
    rect(10, 19, 24, 11, P.cake) + rect(24, 19, 10, 11, P.cakeS) +
    path('M10 19 H34 V21.5 Q32 24 30 21.5 Q27.5 25 25 21.5 Q22 24 19.5 21.5 Q17 25 14.5 21.5 Q12 24 10 21.5Z', P.cream) +
    candle(15, 10, P.yellow, P.yellowS, 0, lit) + candle(22, 10, P.blue, P.blueS, 0.4, lit) + candle(29, 10, P.white, P.whiteS, 0.8, lit)
  );
}

// Balónek: střed (x, y), poloměr r, provázek dlouhý len
function balloon(x, y, r, color, shade, len) {
  const ry = r * 1.2;
  const k = y + ry;
  return (
    stroke(`M${x} ${k + 1.6} q-3 ${len / 3} 0 ${(2 * len) / 3} t0 ${len / 3}`, P.string, 0.8, ' opacity=".6"') +
    el(x, y, r, ry, shade) + el(x - 0.8, y - 0.8, r - 0.9, ry - 1, color) +
    poly(`${x - 1.7},${k + 1.9} ${x + 1.7},${k + 1.9} ${x},${k - 0.4}`, shade) +
    el(x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.36, P.white, -30, ' opacity=".55"')
  );
}

// Dárek (jako u Vánoc)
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

// Vystřelovací konfety 30×30, ústí vpravo nahoře
export function popper() {
  return (
    stroke('M16 13 Q17.5 6 24 7 M13.5 10.5 Q13 3.4 18.6 2.2 M19.4 16.4 Q25.6 13.2 28 17.4', P.coral, 1.3) +
    stroke('M15.6 9 Q20 3 26.6 3.6', P.yellow, 1.3) +
    rect(22, 10, 3, 1.6, P.white, 0.4, ' transform="rotate(30 23.5 10.8)"') + c(27, 11, 1.3, P.yellow) + c(21, 1.4, 1.1, P.white) + c(28.4, 6.4, 1, P.coral) +
    poly('2,28 10.6,12.4 17.6,19.4', P.yellow) +
    poly('2,28 14.1,15.9 17.6,19.4', P.yellowS) +
    stroke('M5.6 21.4 L10.6 26.4 M8.4 16.6 L15.4 23.6', P.coral, 1.8) +
    el(14.1, 15.9, 5, 1.8, P.cream, 45)
  );
}

const balloons = (pairs) => pairs.map(([x, y, r, col, sh, len, sw, d]) => g('', balloon(x, y, r, col, sh, len) + (sw ? swing(x, y + r * 1.2 + len, sw, d || 4.4) : ''))).join('');

export default {
  icon: { w: 48, h: 48, svg: at(3.1, 1.5, 0.95, cake(false)) },
  left: {
    w: 96, h: 56,
    svg: at(4, 10, 1, cake()) + gift(54, 56, 20, 17, P.coral, P.coralS, P.yellow) + gift(78, 56, 13, 11, P.white, P.whiteS, P.coral),
  },
  right: {
    w: 60, h: 56,
    svg: balloons([[18, 13, 8, P.yellow, P.yellowS, 30, 3], [40, 10, 7, P.coral, P.coralS, 36, 3, 5]]),
  },
  card: {
    w: 320, h: 128,
    svg:
      balloons([[30, 30, 14, P.yellow, P.yellowS, 74, 2.5], [60, 22, 12, P.coral, P.coralS, 82, 2.5, 5], [52, 52, 10, P.white, P.whiteS, 56]]) +
      at(100, 26, 2.2, cake()) +
      at(206, 74, 1.6, popper()) +
      gift(256, 128, 34, 28, P.coral, P.coralS, P.yellow) +
      gift(294, 128, 20, 16, P.yellow, P.yellowS, P.white),
  },
};
