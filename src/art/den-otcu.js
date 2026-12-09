import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  navy: '#24476B', navyS: '#1A3552', gold: '#E8B64C', band: '#AEB9C4',
  cork: '#B5835A', corkS: '#8E6340', rod: '#2B3440', reel: '#8C99A6', fishing: '#5D6E7E',
  fish: '#7FA899', fishS: '#5E8A7A', dark: '#1C232C',
  mug: '#1F6F5C', mugS: '#165446', white: '#FFFFFF',
  lid: '#C0392B', lidS: '#972B20', bowl: '#2B3440', bowlS: '#1C232C', leg: '#5D6E7E', smoke: '#FFFFFF',
  wood: '#B5835A', woodS: '#8E6340', steel: '#8C99A6', steelS: '#6B7885',
};

const n = (v) => Math.round(v * 10) / 10;

// Kravata visí z (0, 0), uzel na y = len
function tie(len) {
  const k = len;
  const hw = (y) => 2 + (4 * (y - (k + 5))) / 25;
  let dots = '';
  let row = 0;
  for (let y = k + 9; y <= k + 29; y += 4, row++) {
    const w = hw(y) - 1.4;
    for (let x = -w + (row % 2) * 1.7; x <= w; x += 3.4) dots += c(x, y, 0.65, P.gold);
  }
  return (
    (len > 0 ? stroke(`M-5 0 L-2 ${k} M5 0 L2 ${k}`, P.band, 1.1) : '') +
    poly(`-2,${k + 5} 2,${k + 5} 6,${k + 30} 0,${k + 37} -6,${k + 30}`, P.navy) +
    poly(`0,${k + 5} 2,${k + 5} 6,${k + 30} 0,${k + 37}`, P.navyS) +
    dots +
    poly(`-3.4,${k} 3.4,${k} 2.2,${k + 5.4} -2.2,${k + 5.4}`, P.navy) +
    poly(`0,${k} 3.4,${k} 2.2,${k + 5.4} 0,${k + 5.4}`, P.navyS)
  );
}

// Ryba visí tlamou z (0, 0)
function fish() {
  return (
    el(0, 9, 3.8, 8.8, P.fish) +
    path('M0 0.2 A3.8 8.8 0 0 1 0 17.8 A2 8.8 0 0 0 0 0.2Z', P.fishS) +
    poly('0,16 -4.6,22.4 0,20.4 4.6,22.4', P.fishS) +
    poly('3.4,8 6.4,10.5 3.6,12', P.fishS) +
    c(-1.3, 3.4, 0.8, P.dark) +
    c(-1, 9, 0.5, P.fishS) + c(1, 11.5, 0.5, P.fishS) + c(-0.8, 13.6, 0.5, P.fishS)
  );
}

// Prut od (x0, y0) (rukojeť) ke špičce (x1, y1), na vlasci ryba
function rod(x0, y0, x1, y1, drop, sw = 4, fs = 1) {
  const lx = (t) => x0 + (x1 - x0) * t;
  const ly = (t) => y0 + (y1 - y0) * t;
  return (
    line(lx(0.18), ly(0.18), lx(0.6), ly(0.6), P.rod, 2) +
    line(lx(0.6), ly(0.6), x1, y1, P.rod, 1.3) +
    line(x0, y0, lx(0.2), ly(0.2), P.cork, 3.8) +
    line(lx(0.14), ly(0.14), lx(0.2), ly(0.2), P.corkS, 3.8) +
    c(lx(0.27), ly(0.27) + 2.6, 2.6, P.reel) + line(lx(0.27), ly(0.27) + 2.6, lx(0.27) + 3, ly(0.27) + 4.6, P.rod, 1) +
    g('', line(x1, y1, x1, y1 + drop, P.fishing, 0.6) +
      c(x1, y1 + drop * 0.5, 2.2, P.white) + path(`M${x1 - 2.2} ${y1 + drop * 0.5} A2.2 2.2 0 0 1 ${x1 + 2.2} ${y1 + drop * 0.5}Z`, P.lid) +
      at(x1, y1 + drop, fs, fish()) + swing(x1, y1, sw, 4.6))
  );
}

const MUSTACHE = 'M0 0 C-2 -2.6 -6 -2.6 -8 0.6 C-9.4 2.2 -11 1.6 -11.6 0 C-11 3.8 -6.6 4.6 -3.6 2.4 C-2 1.4 -0.8 1.4 0 1 C0.8 1.4 2 1.4 3.6 2.4 C6.6 4.6 11 3.8 11.6 0 C11 1.6 9.4 2.2 8 0.6 C6 -2.6 2 -2.6 0 0Z';

// Hrnek s knírem: levý okraj x, spodek bottom
function mug(x, bottom) {
  const y = bottom - 15;
  return (
    stroke(`M${x + 4} ${y - 3} q-2 -3 0 -6 M${x + 9} ${y - 3} q-2 -3 0 -6`, P.white, 1.1, ' opacity=".9"') +
    stroke(`M${x + 13} ${y + 3.5} Q${x + 18.5} ${y + 3.5} ${x + 18.5} ${y + 7.5} Q${x + 18.5} ${y + 11.5} ${x + 13} ${y + 11.5}`, P.mugS, 2.2) +
    rect(x, y, 14, 15, P.mug, 1.6) + rect(x + 8, y, 6, 15, P.mugS, 1.2) +
    at(x + 7, y + 7, 0.5, path(MUSTACHE, P.white))
  );
}

// Kotlový gril: okraj mísy na y = 0, nohy končí na y = 18
function grill() {
  return (
    stroke('M-8 -18 q-3 -4 0 -8 q3 -4 0 -8 M0 -20 q-3 -4 0 -8 q3 -4 0 -8 M8 -18 q-3 -4 0 -8', P.smoke, 1.3, ' opacity=".7"') +
    line(-9, 4, -12, 18, P.leg, 1.6) + line(9, 4, 12, 18, P.leg, 1.6) + line(0, 6, 0, 18, P.leg, 1.6) +
    path('M-14 0 A14 9 0 0 0 14 0Z', P.bowl) + path('M0 9 A14 9 0 0 0 14 0 L0 0Z', P.bowlS) +
    path('M-14.5 -0.6 A14.5 11 0 0 1 14.5 -0.6Z', P.lid) + path('M0 -11.6 A14.5 11 0 0 1 14.5 -0.6 L0 -0.6Z', P.lidS) +
    rect(-3, -14.4, 6, 3, P.dark, 1.2) +
    rect(-15, -1.2, 30, 1.8, P.dark, 0.9)
  );
}

// Kladivo ležící, levý konec násady v (0, 0)
function hammer() {
  return (
    rect(0, -2, 26, 4, P.wood, 2) + rect(13, -2, 13, 4, P.woodS, 2) +
    rect(24, -7, 6, 14, P.steel, 1) + rect(27, -7, 3, 14, P.steelS, 1) +
    poly('30,-6 36,-4.5 36,-1.6 30,-1.6', P.steel)
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(24, 3, 1.13, tie(0)) },
  left: {
    w: 106, h: 56,
    svg: rod(6, 54, 64, 6, 13, 4, 1.25) + at(80, -16.8, 1.3, mug(0, 56)),
  },
  right: {
    w: 40, h: 56,
    svg: at(20, 0, 1, g('', tie(4) + swing(0, 0, 3, 4.4))),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 117 Q80 109 160 115 T320 112 V128 H0Z', '#FFFFFF', ' opacity=".45"') +
      at(0, 0, 1.6, rod(6, 78, 64, 12, 16, 3)) +
      at(150, 0, 1.45, tie(6)) +
      at(174, 27.2, 1.8, mug(0, 56)) +
      at(246, 97, 1.7, grill()) +
      at(270, 118, 1.3, hammer()),
  },
};
