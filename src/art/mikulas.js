import { c, el, rect, poly, path, line, stroke, at, heart } from './_shapes.js';

const P = {
  white: '#FFFFFF', whiteS: '#E8DDCB',
  gold: '#F2C14E', goldS: '#C99A2E', skin: '#F2C4A0', nose: '#E3A989', eye: '#4A0C10', blush: '#E99A8A',
  fur: '#2A2022', furS: '#140E10', face: '#5A4340', horn: '#EFE3CC', hornS: '#CDBFA5', tongue: '#F0606C', chain: '#B9B2AE',
  wing: '#F7E7B4', wingS: '#E3CB86',
  paper: '#C89A62', paperS: '#AE814C', paperT: '#DDB27C', orange: '#F28C28', orangeS: '#D9721A', leaf: '#3C8C3C',
  nut: '#B58350', nutS: '#8F6236', ginger: '#8B5A2B',
};

// Hlava Mikuláše s mitrou a vousy (36 široká, mitra nahoře od y ≈ 0,5, vousy dole do y = 38)
function head() {
  return (
    c(18, 19, 6.2, P.skin) +
    c(15.6, 18.5, 0.9, P.eye) + c(20.4, 18.5, 0.9, P.eye) +
    path('M10.5 19 Q9 33 18 38 Q27 33 25.5 19 Q22.5 24.5 18 24.5 Q13.5 24.5 10.5 19Z', P.white) +
    path('M18 24.5 Q22.5 24.5 25.5 19 Q27 33 18 38Z', P.whiteS) +
    c(18, 21.4, 1.2, P.nose) +
    el(15.8, 23.3, 2.7, 1.3, P.white, -12) + el(20.2, 23.3, 2.7, 1.3, P.whiteS, 12) +
    // mitra
    path('M10.5 15.5 L10.5 8 Q11.5 3 18 0.5 Q24.5 3 25.5 8 L25.5 15.5Z', P.white) +
    path('M18 0.5 Q24.5 3 25.5 8 L25.5 15.5 L18 15.5Z', P.whiteS) +
    rect(10.5, 13, 7.5, 2.6, P.gold) + rect(18, 13, 7.5, 2.6, P.goldS) +
    rect(16.9, 1.6, 2.2, 11.6, P.gold) + rect(14.3, 5.4, 7.4, 2, P.gold)
  );
}

// Berla: x = osa, top = vrchol závitu, bottom = spodek
function crozier(x, top, bottom, w = 2.4) {
  return (
    line(x, bottom, x, top + 9, P.gold, w) +
    stroke(`M${x} ${top + 10} Q${x} ${top} ${x + 6} ${top} Q${x + 11} ${top} ${x + 11} ${top + 5} Q${x + 11} ${top + 9} ${x + 7} ${top + 9} Q${x + 4.5} ${top + 9} ${x + 5} ${top + 6}`, P.gold, w) +
    c(x, top + 13, w * 0.95, P.goldS)
  );
}

// Celý Mikuláš s berlou: 46×52, stojí na y = 52
function figure() {
  return (
    crozier(34, 2, 52) +
    path('M5 52 L9 33.5 Q18 29.5 27 33.5 L31 52Z', P.white) +
    path('M18 31 Q23 31.5 27 33.5 L31 52 L18 52Z', P.whiteS) +
    rect(12.6, 35, 3, 17, P.gold) + rect(20.4, 35, 3, 17, P.goldS) +
    head() +
    c(33.4, 37, 2.6, P.skin)
  );
}

// Chlupatý obrys
function fur(cx, cy, rx, ry, spikes, depth, fill) {
  const pts = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const k = i % 2 ? 1 - depth : 1;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return poly(pts.join(' '), fill);
}

const link = (x, y) =>
  `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="1.4" fill="none" stroke="${P.chain}" stroke-width="1.1" transform="rotate(32 ${x} ${y})"/>`;

// Čert: 36×46, stojí na y = 46
function cert() {
  return (
    stroke('M27 39 Q37 37 33 26', P.fur, 1.7) + poly('30.6,24 35.4,24.6 32.4,28.4', P.fur) +
    fur(18, 35, 12, 11, 16, 0.13, P.fur) +
    link(9, 30) + link(12.6, 32.2) + link(16.2, 34.4) + link(19.8, 36.6) + link(23.4, 38.8) +
    path('M11.5 11 Q6.5 7 8 1 Q10.5 6 14.5 8.5Z', P.horn) +
    path('M24.5 11 Q29.5 7 28 1 Q25.5 6 21.5 8.5Z', P.hornS) +
    fur(18, 17, 10, 9.5, 14, 0.12, P.fur) +
    el(18, 19, 6.6, 5.9, P.face) +
    c(15.2, 17.2, 2, P.white) + c(20.8, 17.2, 2, P.white) +
    c(15.6, 17.7, 1, P.furS) + c(21.2, 17.7, 1, P.furS) +
    line(12.8, 14, 16.4, 15.1, P.furS, 1.2) + line(23.2, 14, 19.6, 15.1, P.furS, 1.2) +
    path('M16.2 21.8 Q18 29.5 19.8 21.8Z', P.tongue) +
    stroke('M14.5 21.2 Q18 23.6 21.5 21.2', P.furS, 1.1)
  );
}

// Anděl: 32×46, stojí na y = 46
function angel() {
  return (
    path('M14 24 Q4 10 1.5 20 Q1 29 14 29Z', P.wing) +
    path('M18 24 Q28 10 30.5 20 Q31 29 18 29Z', P.wingS) +
    path('M16 18 Q11 22 9 46 L23 46 Q21 22 16 18Z', P.white) +
    path('M16 18 Q21 22 23 46 L16 46Z', P.whiteS) +
    rect(11.2, 30.5, 9.6, 2, P.gold) +
    c(16, 14, 5, P.skin) +
    path('M10.8 14.5 Q10.5 8.2 16 8.2 Q21.5 8.2 21.2 14.5 Q19.5 10.6 16 10.6 Q12.5 10.6 10.8 14.5Z', P.gold) +
    c(11.2, 15.4, 1.7, P.gold) + c(20.8, 15.4, 1.7, P.goldS) +
    c(14.3, 14.6, 0.75, P.eye) + c(17.7, 14.6, 0.75, P.eye) +
    c(13.4, 16.4, 1, P.blush, ' opacity=".7"') + c(18.6, 16.4, 1, P.blush, ' opacity=".7"') +
    `<ellipse cx="16" cy="5" rx="5" ry="1.6" fill="none" stroke="${P.gold}" stroke-width="1.4"/>`
  );
}

// Nadílka v papírovém pytlíku: 30×32, stojí na y = 32
function bag() {
  const zig = [];
  for (let i = 0; i <= 12; i++) zig.push(`${3 + i * 2},${i % 2 ? 12 : 13.6}`);
  return (
    c(10, 10.5, 5.5, P.orange) + path('M10 5 A5.5 5.5 0 0 1 10 16Z', P.orangeS) + el(11.6, 4.6, 2.6, 1.1, P.leaf, -30) +
    heart(21.5, 9.5, 12, P.ginger) + heart(21.5, 9.6, 8, 'none', ' stroke="#FFF7EA" stroke-width=".8"') +
    el(16, 12.6, 3.6, 3, P.nut) + line(16, 10, 16, 15.2, P.nutS, 0.8) +
    path('M3 13 L27 13 L28.5 32 L1.5 32Z', P.paper) +
    path('M15 13 L27 13 L28.5 32 L15 32Z', P.paperS) +
    poly(`3,15 ${zig.join(' ')} 27,15`, P.paperT)
  );
}

const ground = (y = 118) => path(`M0 ${y} Q60 ${y - 8} 120 ${y - 2} T240 ${y - 5} T320 ${y - 2} V128 H0Z`, '#FFF7EA', ' opacity=".14"');

export default {
  icon: { w: 48, h: 48, svg: at(3.3, 1.6, 1.15, head()) },
  left: { w: 92, h: 56, svg: at(4, 4, 1, figure()) + at(58, 24, 1, bag()) },
  right: { w: 72, h: 56, svg: at(2, 10, 1, angel()) + at(34, 10, 1, cert()) },
  card: {
    w: 320, h: 128,
    svg:
      ground() +
      at(14, 49.8, 1.7, angel()) +
      at(80, 16.2, 2.15, figure()) +
      at(184, 76.8, 1.6, bag()) +
      at(240, 47.5, 1.75, cert()),
  },
};
