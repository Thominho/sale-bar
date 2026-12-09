import { c, el, path, stroke, line, rect, g, at, swing } from './_shapes.js';

const P = {
  goose: '#FFFFFF', gooseS: '#E6DCD0', beak: '#F28C28', beakS: '#D9731A', eye: '#2B1A10',
  wine: '#F3D9A4', glass: '#FFFFFF',
  horse: '#FFFFFF', bridle: '#C8102E', horseS: '#E6DCD0', mane: '#F3D9A4', maneS: '#D9BC80',
  gold: '#F3D9A4', goldS: '#D9BC80', nail: '#5C1A2B',
  roll: '#D9A05B', rollS: '#B97F3E', plate: '#FFF4E6', plateS: '#E9D7C2', snow: '#FFFFFF',
};

// Husa hledící doleva, 40×44, stojí na y = 44
export function goose() {
  return (
    stroke('M21 38 V43.4 M27 38 V43.4', P.beak, 1.7) +
    stroke('M18.6 43.6 H23 M24.6 43.6 H29', P.beakS, 1.6) +
    path('M8 30 Q8 21 18 20 Q30 19 38.5 22.5 Q36.5 26 33.5 27 Q35.5 32 30 36 Q24 40 16 39 Q8 37 8 30Z', P.goose) +
    path('M16 27.5 Q26 23 34.5 26 Q31.5 33.5 22 34.5 Q16 33.5 16 27.5Z', P.gooseS) +
    path('M8.4 30.5 Q3.4 20 6 10 L14.2 9.2 Q12.4 17 17.4 25Z', P.goose) +
    c(10, 7.6, 4.9, P.goose) +
    path('M5.7 6.3 L0 9.2 L5.5 11Z', P.beak) + path('M2.6 7.9 L0 9.2 L5.5 11 L5.6 9Z', P.beakS) +
    c(9.4, 6.3, 0.95, P.eye)
  );
}

// Sklenka mladého vína 16×36
export function wineGlass() {
  return (
    path('M2 2 H14 Q15 14 8 17 Q1 14 2 2Z', P.glass, ' opacity=".28"') +
    path('M2.4 7 H13.6 Q13.6 14 8 16.2 Q2.4 14 2.4 7Z', P.wine) +
    stroke('M4 4 Q3.5 9 5.2 13', P.glass, 1, ' opacity=".7"') +
    rect(7.2, 16.4, 1.6, 15.6, P.glass, 0, ' opacity=".6"') +
    el(8, 33.8, 6, 1.7, P.glass, 0, ' opacity=".6"')
  );
}

// Hlava bílého koně hledící doprava, 48×52
export function horse() {
  return (
    path('M6 52 C6 38 9 26 15 17 L16 4 L20 9.5 L22.5 3 L25.5 10 C32 14 40 20 44.5 28 C46.5 32.5 44 36.5 39.5 36.5 C35.5 36.5 32 34 29 31.5 C27.5 38 29.5 45 31.5 52Z', P.horse) +
    path('M37.5 24.5 C41.5 26.5 46 30 44.5 34 C43.6 36.4 41.6 36.5 39.5 36.5 C37 36.5 35 35.2 33.6 34Z', P.horseS) +
    path('M29 31.5 C27.5 38 29.5 45 31.5 52 H26 C25 44 25.6 37 27.6 30.2Z', P.horseS) +
    path('M15 17 C11 24 9 33 8.6 44 L5.4 46.5 C5 34 8 21 13.4 12 L16 4 L17.2 12.4Z', P.mane) +
    path('M8.6 44 L5.4 46.5 C5.6 40 6.6 34 8 29 C8.4 34 8.6 39 8.6 44Z', P.maneS) +
    path('M22.4 8.6 Q27.6 11.6 25.4 16.4 Q23.4 13.2 20.8 12.2Z', P.mane) +
    path('M17.6 6.2 L19.6 9.6 L17.3 11Z', P.horseS) +
    stroke('M24.4 11.6 Q26.6 22 29.4 31.2 M37.2 23.6 Q35 30 37.8 36.2 M26.8 18.6 Q32 21.6 37.2 23.6', P.bridle, 1.4) +
    c(28.4, 26.2, 1.3, P.gold) +
    el(27, 17, 1.3, 1.8, P.eye, -15) + c(26.6, 16.3, 0.45, P.horse) +
    c(42.6, 31, 1, P.eye)
  );
}

// Podkova (otevřená nahoru pro štěstí) 24×24
export function horseshoe() {
  return (
    path('M3 2 H9 V12 Q9 17 12 17 Q15 17 15 12 V2 H21 V12 Q21 23 12 23 Q3 23 3 12Z', P.gold) +
    path('M12 17 Q15 17 15 12 V2 H21 V12 Q21 23 12 23Z', P.goldS) +
    c(6, 6, 0.9, P.nail) + c(6, 11, 0.9, P.nail) + c(18, 6, 0.9, P.nail) + c(18, 11, 0.9, P.nail) +
    c(7.6, 17.4, 0.9, P.nail) + c(16.4, 17.4, 0.9, P.nail)
  );
}

// Zavěšená podkova: x = osa, len = délka provázku
function hangingShoe(x, len, s = 1, sw = 0) {
  const content =
    stroke(`M${x} 0 V${len} L${x - 6 * s} ${len + 10 * s} M${x} ${len} L${x + 6 * s} ${len + 10 * s}`, P.plate, 0.9, ' opacity=".6"') +
    at(x - 12 * s, len + 8 * s, s, horseshoe());
  return sw ? g('', content + swing(x, 0, sw, 4.2)) : content;
}

// Svatomartinský rohlíček 30×16
export function roll() {
  return (
    path('M2 12 Q4 2 15 1 Q26 2 28 12 Q26 14.5 24 12 Q22 6 15 6 Q8 6 6 12 Q4 14.5 2 12Z', P.roll) +
    path('M15 1 Q26 2 28 12 Q26 14.5 24 12 Q22 6 15 6Z', P.rollS) +
    stroke('M8 4.6 L9.8 7.4 M14 2.4 V6 M20 3.6 L18.6 6.8', P.rollS, 1, ' opacity=".9"') +
    el(10, 3.6, 2.2, 0.9, P.plate, -25, ' opacity=".55"')
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(4, 2, 0.95, goose()) },
  left: {
    w: 90, h: 56,
    svg: at(2, 12, 1, goose()) + at(46, 20, 1, wineGlass()) + at(64, 43.4, 0.82, roll()),
  },
  right: { w: 52, h: 56, svg: hangingShoe(26, 6, 1, 4) },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 116 Q80 108 160 114 T320 112 V128 H0Z', P.snow, ' opacity=".14"') +
      at(14, 24, 2, horse()) +
      at(128, 62, 1.5, goose()) +
      at(204, 74, 1.5, wineGlass()) +
      el(250, 123.5, 22, 4, P.plateS) + el(250, 122.5, 21, 3.4, P.plate) +
      at(234, 104.5, 1.1, roll()) +
      hangingShoe(262, 6, 1.2, 3),
  },
};
