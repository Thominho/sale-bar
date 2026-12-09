import { c, el, rect, poly, path, line, g, at, star } from './_shapes.js';

const P = {
  bottle: '#3E8E66', bottleS: '#2E6E4E', gold: '#F6C445', goldS: '#D2A22C', label: '#FFF6DE', labelS: '#E8DDC0',
  cork: '#D9B98A', corkS: '#BF9C6A', foam: '#FFFFFF', glass: '#CFDCF2', glassS: '#A9BCDD', liquid: '#F6C445', liquidS: '#D9A42E',
  face: '#FFF6DE', ink: '#0E1A3A', pink: '#FF6B8B', pinkS: '#D94C6C', blue: '#7FD4FF', stick: '#C9A36B',
};

// Láhev šampaňského 20×50, stojí na y = 50
function bottle() {
  return (
    path('M2 50 L2 28 Q2 22 7 19 L7 6 L13 6 L13 19 Q18 22 18 28 L18 50Z', P.bottle) +
    path('M10 6 L13 6 L13 19 Q18 22 18 28 L18 50 L10 50Z', P.bottleS) +
    path('M6.4 4.5 L13.6 4.5 L13.6 16 Q10 17.5 6.4 16Z', P.gold) +
    path('M10 4.5 L13.6 4.5 L13.6 16 Q11.8 16.9 10 17Z', P.goldS) +
    rect(2, 31, 16, 11, P.label) + rect(10, 31, 8, 11, P.labelS) +
    rect(2, 33.4, 16, 1.2, P.gold) + rect(2, 38.4, 16, 1.2, P.goldS) +
    c(5, 26, 1.1, '#FFFFFF', ' opacity=".45"')
  );
}

// Láhev nakloněná, vystřelená zátka a pěna: 48×56, stojí na y = 56
function popping() {
  return (
    at(6, 6, 1, g('rotate(18 10 50)', bottle())) +
    c(30.5, 10.5, 2.8, P.foam) + c(33.5, 7.6, 2.3, P.foam) + c(28.6, 7.2, 1.9, P.foam) +
    c(36.4, 4.8, 1.6, P.foam) + c(38.4, 9.6, 1, P.foam) + c(32.6, 3, 0.9, P.foam) + c(26.4, 3.6, 0.8, P.foam) +
    g('rotate(35 43 4.5)', rect(40.5, 1.5, 5, 6, P.cork, 1) + rect(43, 1.5, 2.5, 6, P.corkS)) +
    star(44, 13, 2.6, 1, P.gold, 4)
  );
}

// Sklenka na šampaňské 12×40, noha na y = 40
export function flute(glass = P.glass, glassS = P.glassS, liquid = P.liquid, liquidS = P.liquidS) {
  return (
    path('M1 0 L11 0 L10.2 13 Q9.8 19 6 19.6 Q2.2 19 1.8 13Z', glass) +
    path('M6 0 L11 0 L10.2 13 Q9.8 19 6 19.6Z', glassS) +
    path('M1.4 6 L10.6 6 L10.2 13 Q9.8 18.4 6 18.9 Q2.2 18.4 1.8 13Z', liquid) +
    path('M6 6 L10.6 6 L10.2 13 Q9.8 18.4 6 18.9Z', liquidS) +
    c(4.4, 11, 0.6, '#FFFFFF') + c(6.8, 14.6, 0.5, '#FFFFFF') + c(5.2, 8.4, 0.45, '#FFFFFF') +
    rect(5.3, 19.4, 1.4, 18.8, glass) +
    el(6, 38.6, 5, 1.4, glass) + path('M6 37.2 A5 1.4 0 0 1 6 40Z', glassS)
  );
}

// Dvě přiťukávající sklenky: 42×46, stojí na y = 46
export function cheers(colors = []) {
  const f = flute(...colors);
  return (
    g('translate(0 6) rotate(10 6 40)', f) +
    g('translate(24.4 6) rotate(-10 6 40)', f) +
    star(18.6, 2.6, 3.2, 1.1, colors[2] || P.gold, 4)
  );
}

// Budík těsně před půlnocí
function clock(cx, cy, r) {
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const r1 = r - 3.4;
    const r2 = r - (i % 3 ? 4.6 : 5.6);
    ticks += line(cx + r1 * Math.sin(a), cy - r1 * Math.cos(a), cx + r2 * Math.sin(a), cy - r2 * Math.cos(a), P.ink, i % 3 ? 0.8 : 1.3);
  }
  const hand = (deg, len, w) => {
    const a = (deg * Math.PI) / 180;
    return line(cx, cy, cx + len * Math.sin(a), cy - len * Math.cos(a), P.ink, w);
  };
  return (
    line(cx - r * 0.55, cy + r * 0.7, cx - r * 0.85, cy + r + 2.6, P.goldS, 2.2) +
    line(cx + r * 0.55, cy + r * 0.7, cx + r * 0.85, cy + r + 2.6, P.goldS, 2.2) +
    c(cx - r * 0.66, cy - r * 0.88, r * 0.36, P.gold) + c(cx + r * 0.66, cy - r * 0.88, r * 0.36, P.goldS) +
    rect(cx - 1, cy - r - 3.4, 2, 3, P.goldS) +
    c(cx, cy, r, P.gold) + path(`M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r}Z`, P.goldS) +
    c(cx, cy, r - 2.2, P.face) +
    ticks +
    hand(-2.5, r * 0.42, 1.8) + hand(-30, r * 0.66, 1.2) +
    c(cx, cy, 1.3, P.goldS)
  );
}

// Ohňostroj; anim = rozprsknutí se opakuje
function burst(cx, cy, r, color, n = 12, anim = false, begin = 0) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    s += line(Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38, Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, color, 1.4);
    s += c(Math.cos(a) * (r + 0.6), Math.sin(a) * (r + 0.6), 0.9, color);
  }
  if (anim) {
    s +=
      `<animateTransform attributeName="transform" type="scale" values=".25;1;1.06" keyTimes="0;.45;1" dur="2.6s" begin="${begin}s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.65;1" dur="2.6s" begin="${begin}s" repeatCount="indefinite"/>`;
  }
  return g(`translate(${cx} ${cy})`, `<g>${s}</g>`);
}

// Rachejtle letící vzhůru: 10×36, špička na y = 0
function rocket() {
  return (
    poly('5,0 9,7 1,7', P.gold) + poly('5,0 9,7 5,7', P.goldS) +
    rect(1, 7, 8, 13, P.pink) + rect(5, 7, 4, 13, P.pinkS) + rect(1, 11, 8, 1.6, P.gold) +
    line(5, 20, 5, 36, P.stick, 1.2) +
    c(3, 23, 1.1, P.gold) + c(7.2, 25.6, 0.9, P.gold) + c(4.2, 28.6, 0.8, '#FFFFFF') + c(6.4, 32, 0.6, P.pink) + c(3.4, 34.6, 0.5, P.gold)
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(5, 2, 0.8, popping()) },
  left: { w: 96, h: 56, svg: popping() + at(52, 10, 1, cheers()) },
  right: {
    w: 66, h: 56,
    svg: clock(22, 37, 13) + burst(52, 15, 10, P.pink, 12, true) + star(44, 40, 2.2, 0.8, P.blue, 4),
  },
  card: {
    w: 320, h: 128,
    svg:
      burst(34, 24, 15, P.gold, 14, true) +
      burst(100, 28, 10, P.blue, 12) +
      burst(226, 26, 16, P.pink, 14, true, 1.3) +
      burst(150, 12, 7, '#FFFFFF', 10) +
      star(270, 70, 2.4, 0.9, P.blue, 4) + star(64, 62, 2, 0.8, '#FFFFFF', 4) +
      at(8, 32.8, 1.7, popping()) +
      clock(124, 100, 20) +
      g('rotate(12 177 60)', at(172, 30, 1.2, rocket())) +
      at(200, 56.7, 1.55, cheers()),
  },
};
