import { c, el, rect, path, stroke, g, at, spin } from './_shapes.js';

const P = {
  sun: '#F2652B', sunS: '#D94A1A', ray: '#FF8A1F',
  red: '#E8432E', redS: '#C4301F', white: '#FFFFFF', whiteS: '#EADFC8',
  pole: '#7A4A2A', cone: '#E0A050', coneS: '#BF8236', waffle: '#F5CE8E',
  choc: '#7A4A2A', chocS: '#5C341C', pink: '#F48FB1', pinkS: '#D9688F',
  melon: '#EF4B4B', melonS: '#D63A3A', rind: '#2E9E4F', rindL: '#B5E07A', seed: '#3A1A10',
  glass: '#2B1A10', sea: '#3BB4E5', seaS: '#2A9BD0', sand: '#F9DE8E',
};

// Slunce se středem (cx, cy) a poloměrem r; paprsky se pomalu otáčejí
export function sun(cx, cy, r, turning = true) {
  const start = r + r * 0.25;
  const len = r * 0.6;
  const w = r * 0.32;
  let rays = '';
  for (let i = 0; i < 12; i++) {
    rays += rect(cx - w / 2, cy - start - len, w, len, P.ray, w / 2, ` transform="rotate(${i * 30} ${cx} ${cy})"`);
  }
  return (
    g('', rays + (turning ? spin(cx, cy, 30) : '')) +
    c(cx, cy, r, P.sunS) +
    c(cx - r * 0.1, cy - r * 0.1, r * 0.9, P.sun) +
    c(cx - r * 0.4, cy - r * 0.4, r * 0.2, P.white, ' opacity=".5"')
  );
}

// Kornout se dvěma kopečky, 20×46, špička na y = 46
export function iceCream() {
  return (
    path('M2 22 H18 L10 46Z', P.cone) +
    path('M10 22 H18 L10 46Z', P.coneS) +
    stroke('M4.5 25 L11.5 38 M8.5 23.5 L14.5 31 M15.5 25 L8 39.5 M11.5 23.5 L5 30', P.waffle, 0.9, ' opacity=".8"') +
    c(10, 17, 8.5, P.chocS) + c(9.2, 16.2, 7.7, P.choc) +
    path('M1.6 19 Q3 25 5 22 Q7 27 9.5 23 Q12 26.5 14 22.5 Q16.5 25.5 18.4 19Z', P.choc) +
    c(10, 8.2, 7.4, P.pinkS) + c(9.3, 7.5, 6.7, P.pink) +
    c(7, 4.6, 1.5, P.white, ' opacity=".55"')
  );
}

// Pruhovaný slunečník 48×52, tyč končí na y = 52
export function umbrella() {
  return (
    stroke('M24 10 V52', P.pole, 2.2) +
    path('M2 18 A22 14 0 0 1 46 18 Q40.5 22 35 18 Q29.5 22 24 18 Q18.5 22 13 18 Q7.5 22 2 18Z', P.white) +
    path('M24 4 A22 14 0 0 1 46 18 Q40.5 22 35 18Z', P.whiteS) +
    path('M24 4 A22 14 0 0 0 2 18 Q7.5 22 13 18Z', P.red) +
    path('M24 4 L24 18 Q29.5 22 35 18Z', P.redS) +
    c(24, 3.6, 1.7, P.pole)
  );
}

// Plátek melounu 30×28, kůrka dole
export function melon() {
  return (
    path('M15 0 L1 20 Q15 27 29 20Z', P.melon) +
    path('M15 0 L29 20 Q22 23.5 15 24Z', P.melonS) +
    path('M1 20 Q15 27 29 20 L29.6 21.4 Q15 29 0.4 21.4Z', P.rindL) +
    path('M0.4 21.4 Q15 29 29.6 21.4 L30 23.5 Q15 31.5 0 23.5Z', P.rind) +
    el(12.5, 11, 0.9, 1.6, P.seed, -15) + el(17.5, 13, 0.9, 1.6, P.seed, 15) +
    el(10, 17, 0.9, 1.6, P.seed, -25) + el(15.5, 19, 0.9, 1.6, P.seed) + el(21, 18, 0.9, 1.6, P.seed, 25)
  );
}

// Sluneční brýle 34×13
export function sunglasses() {
  return (
    rect(1, 1.4, 32, 2.4, P.glass, 1.2) +
    path('M2 2 H15.5 Q15.5 12.5 8.7 12.5 Q2 12.5 2 2Z', P.glass) +
    path('M18.5 2 H32 Q32 12.5 25.3 12.5 Q18.5 12.5 18.5 2Z', P.glass) +
    el(6, 5.4, 2, 1.1, P.white, -20, ' opacity=".45"') +
    el(22.5, 5.4, 2, 1.1, P.white, -20, ' opacity=".45"')
  );
}

export default {
  icon: { w: 48, h: 48, svg: sun(24, 24, 10.5, false) },
  left: {
    w: 102, h: 56,
    svg: at(2, 4, 1, umbrella()) + at(50, 10, 1, iceCream()) + at(71, 28.5, 1, melon()),
  },
  right: { w: 56, h: 56, svg: sun(28, 27, 10) },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 92 Q20 88 40 92 T80 92 T120 92 T160 92 T200 92 T240 92 T280 92 T320 92 V106 H0Z', P.sea) +
      path('M0 99 Q20 96 40 99 T80 99 T120 99 T160 99 T200 99 T240 99 T280 99 T320 99 V106 H0Z', P.seaS) +
      path('M0 104 Q80 99 160 103 T320 102 V128 H0Z', P.sand) +
      sun(238, 42, 14) +
      at(14, 22, 2, umbrella()) +
      at(118, 80, 1.6, melon()) +
      at(176, 48, 1.7, iceCream()) +
      at(222, 106, 1.5, sunglasses()),
  },
};
