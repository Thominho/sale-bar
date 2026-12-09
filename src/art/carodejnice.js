import { c, el, rect, poly, path, line, stroke, g, at, star, flicker } from './_shapes.js';

const P = {
  moon: '#F6E7C1', moonS: '#EBD6A6', crater: '#E2CB96', dark: '#0B1824',
  red: '#E5482A', orange: '#FF8A1F', yellow: '#FFD166', core: '#FFF3C4',
  log: '#7A4A2A', logS: '#5A3520', straw: '#D9A441', strawS: '#B8862E', stick: '#8A5A33', bind: '#8B2E1F',
  star: '#FFEFD6', hill: '#0E2232', hillL: '#163248',
};

// Silueta čarodějnice na koštěti, letí doprava. Zhruba x -27…10, y -26…7.
function witch() {
  return (
    line(-17, 4.5, 16, -1.2, P.dark, 1.7) +
    poly('-15,3.4 -25,-1 -27.5,3 -26.5,8 -24,11 -15,6.2', P.dark) +
    poly('0,-11 3,-9.4 5,-2 -1,3 -11,1.5 -15,-3 -7,-6 -2.4,-11', P.dark) +
    poly('0,1 6,3.8 9,3.6 10.4,6 5,6.8 -1.4,3.6', P.dark) +
    poly('2,-8.6 8.4,-3 9.4,-1.6 7.6,-0.8 0.8,-6', P.dark) +
    c(1, -14, 2.7, P.dark) +
    poly('-1,-15.4 -7.6,-13 -10.6,-8.6 -4,-11 0,-12', P.dark) +
    el(0.4, -15.9, 5.8, 1.15, P.dark, -8) +
    poly('-2.8,-16 3.6,-16.8 -0.6,-22.4 -5.4,-25.8 -2.8,-21.8', P.dark)
  );
}

// Měsíc s čarodějnicí: střed (0, 0), poloměr r
function moon(r) {
  const s = (0.85 * r) / 20;
  return (
    c(0, 0, r, P.moon) +
    path(`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${r * 0.62} ${r} 0 0 0 0 ${-r}Z`, P.moonS) +
    el(-r * 0.45, r * 0.5, r * 0.16, r * 0.11, P.crater) + el(r * 0.5, -r * 0.48, r * 0.12, r * 0.09, P.crater) +
    el(-r * 0.2, -r * 0.62, r * 0.09, r * 0.07, P.crater) +
    at(8.5 * s, 7 * s, s, witch())
  );
}

const flame = (k, fill) =>
  g(`scale(${k})`, path('M-10 0 Q-13 -10 -5 -16 Q-6 -9 -1 -11 Q-2 -20 4 -26 Q4 -16 9 -11 Q12 -5 10 0Z', fill));

// Vatra: spodek ve (0, 0)
function fire() {
  return (
    g('', flame(1.08, P.red) + flame(0.86, P.orange) + flame(0.6, P.yellow) + flame(0.32, P.core) + flicker(1.4)) +
    g('rotate(-18)', rect(-13, -4, 26, 5, P.log, 2.5)) +
    g('rotate(18)', rect(-13, -4, 26, 5, P.logS, 2.5)) +
    c(-7, -33, 1.1, P.orange) + c(5, -37, 0.9, P.yellow) + c(-1, -42, 0.8, P.orange)
  );
}

// Koště opřené, spodek ve (0, 0)
function broom() {
  return (
    stroke('M7 -46 L-0.5 -15', P.stick, 2.2) +
    poly('-4,-17 3,-15 7,0 -9,0', P.straw) +
    poly('-0.5,-16 3,-15 7,0 -1,0', P.strawS) +
    stroke('M-4 -6 L-6 -1 M0 -9 L-1 -1 M3 -8 L4 -1', P.strawS, 0.8) +
    g('rotate(14 -0.5 -16)', rect(-4.6, -18, 8.4, 3, P.bind, 1))
  );
}

const twinkle = (x, y, r) => star(x, y, r, r * 0.3, P.star, 4);

export default {
  icon: { w: 48, h: 48, svg: at(24, 24, 1, moon(21)) },
  left: {
    w: 104, h: 56,
    svg: at(26, 28, 1, moon(21)) + at(78, 54, 1, fire()),
  },
  right: {
    w: 52, h: 56,
    svg: at(22, 56, 1, broom()) + twinkle(42, 14, 3) + twinkle(8, 20, 2.2) + twinkle(36, 34, 1.6),
  },
  card: {
    w: 320, h: 128,
    svg:
      twinkle(150, 18, 3) + twinkle(184, 40, 2) + twinkle(18, 96, 2) + twinkle(250, 22, 2.4) + twinkle(130, 62, 1.6) +
      at(72, 52, 1, moon(38)) +
      path('M0 112 Q60 98 130 108 Q200 118 250 104 Q290 96 320 102 V128 H0Z', P.hillL) +
      path('M0 120 Q80 112 160 120 T320 116 V128 H0Z', P.hill) +
      at(204, 122, 1.9, fire()) +
      at(270, 124, 1.45, broom()),
  },
};
