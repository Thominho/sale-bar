import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  dog: '#C47A3A', dogS: '#A05F27', dogD: '#7A4520', cream: '#F7E6D3', creamS: '#E6CBAE',
  cat: '#646C7C', catS: '#4B5261', catW: '#F7F3EE', catWS: '#DDD5CC', pink: '#E79A9A',
  dark: '#3A2414', teal: '#2F7D6D', tealS: '#24604F', tealL: '#64AE9D', gold: '#F2B640',
  coral: '#E2725B', coralS: '#C2553F', coralL: '#F5A693',
  red: '#D9534F', redS: '#B23C38', redL: '#E8716D', kib: '#9A5A2A', kibS: '#7A4520',
  bone: '#FFFFFF', boneS: '#E9D7C4', paw: '#4A2A12', white: '#FFFFFF',
};

const n = (v) => Math.round(v * 10) / 10;

// Sedící pes z profilu 36×44, stojí na y = 44, dívá se doprava
export function dog(wag = false) {
  const tail = stroke('M7 38 Q0.5 37 1 28.5', P.dogS, 3.2);
  return (
    (wag ? g('', tail + swing(7, 38, 10, 1.1)) : tail) +
    path('M15 15 Q6 21 4 33 Q3 42 8 44 H22 L25 26 Q25 18 21 15Z', P.dog) +
    el(11, 36.5, 7.6, 7.4, P.dogS) +
    el(13.5, 42.6, 5.2, 1.6, P.dogS) +
    rect(16.5, 27, 4.6, 17, P.dogS, 2.2) +
    rect(21.5, 27, 4.6, 17, P.dog, 2.2) +
    el(24.4, 43, 2.9, 1.2, P.cream) +
    path('M20.5 16 Q26 19 26 26 Q25.6 31 22 31.5 Q22 24 18.5 19Z', P.cream) +
    path('M15.5 15.8 L23.5 18.6 L22.6 21.4 L14.4 18.4Z', P.teal) +
    c(20.2, 21.8, 1.6, P.gold) +
    c(22, 10.5, 7.2, P.dog) +
    path('M24 8 Q31 7.4 33.6 10.6 Q35.8 13.8 33 15.8 Q29 17.4 24.5 15.5Z', P.cream) +
    path('M25 15.6 Q29 17.4 33 15.8 Q34.8 14.6 34.6 13.2 Q30 15.8 25 13.8Z', P.creamS) +
    c(34.3, 11, 1.7, P.dark) +
    c(25, 8.6, 1.15, P.dark) +
    path('M15.5 4.6 Q20.5 2.4 21 7 Q21 13 18 17.4 Q15.6 18.8 14.2 16.4 Q12.6 10 15.5 4.6Z', P.dogD) +
    el(18.6, 4.8, 2.2, 1.2, P.white, -30, ' opacity=".25"')
  );
}

// Sedící kočka zepředu 30×42, stojí na y = 42
export function cat(swish = false) {
  const tail = stroke('M21 41 Q29.5 41 28.5 32 Q27.8 26 30.5 22.5', P.catS, 3.2);
  return (
    (swish ? g('', tail + swing(21, 41, 6, 2.6)) : tail) +
    path('M14 15 Q22 16 24 31 Q25.5 42 14 42 Q2.5 42 4 31 Q6 16 14 15Z', P.cat) +
    path('M14 15 Q22 16 24 31 Q25.5 42 14 42Z', P.catS) +
    path('M14 19 Q18.4 22 17.6 30 Q17 35 14 36.4 Q11 35 10.4 30 Q9.6 22 14 19Z', P.catW) +
    rect(9.6, 31.5, 4, 10.5, P.cat, 2) +
    rect(14.4, 31.5, 4, 10.5, P.catS, 2) +
    el(11.6, 41.2, 2.5, 1.2, P.catW) + el(16.4, 41.2, 2.5, 1.2, P.catWS) +
    poly('5.6,9 6.6,-0.5 12.6,5', P.cat) + poly('22.4,9 21.4,-0.5 15.4,5', P.catS) +
    poly('7.4,6.8 7.8,2 10.6,4.6', P.pink) + poly('20.6,6.8 20.2,2 17.4,4.6', P.pink) +
    el(14, 10.6, 8.8, 7.2, P.cat) +
    path('M14 3.4 A8.8 7.2 0 0 1 14 17.8Z', P.catS) +
    el(14, 14, 3.2, 2.4, P.catW) +
    el(10.6, 9.6, 1.1, 1.5, P.dark) + el(17.4, 9.6, 1.1, 1.5, P.dark) +
    poly('12.8,12.2 15.2,12.2 14,13.6', P.pink)
  );
}

// Miska s granulemi 28×14, stojí na y = 14
export function bowl() {
  return (
    c(7, 4.6, 2.4, P.kibS) + c(11.5, 3.2, 2.6, P.kib) + c(16.5, 3.4, 2.6, P.kibS) + c(21, 4.8, 2.3, P.kib) +
    c(9, 5.4, 2.2, P.kib) + c(14, 5, 2.4, P.kib) + c(19, 5.6, 2.2, P.kibS) + c(13.4, 1.6, 2, P.kibS) +
    path('M1.5 8 H26.5 L23.5 14 H4.5Z', P.red) +
    path('M17 8 H26.5 L23.5 14 H17Z', P.redS) +
    rect(0, 6, 28, 3, P.redL, 1.5) +
    paw(10.5, 11.2, 0.42, P.white, ' opacity=".75"')
  );
}

// Otisk tlapky se středem (x, y), velikost s (1 ≈ 10 px)
export function paw(x, y, s, fill = P.paw, extra = ' opacity=".18"') {
  const k = s;
  return g(`translate(${n(x)} ${n(y)}) scale(${k})`,
    path('M0 -0.6 Q3.6 -0.6 4.2 3 Q4.4 5.6 2 5.4 Q0.8 5 0 5 Q-0.8 5 -2 5.4 Q-4.4 5.6 -4.2 3 Q-3.6 -0.6 0 -0.6Z', fill) +
    el(-4.4, -2.8, 1.6, 2.1, fill, -20) + el(-1.5, -5, 1.6, 2.2, fill, -6) +
    el(1.5, -5, 1.6, 2.2, fill, 6) + el(4.4, -2.8, 1.6, 2.1, fill, 20), extra);
}

// Kost se středem (0, 0), délka asi 22
export function bone() {
  const shape = (dy, fill) =>
    rect(-7.5, -2.2 + dy, 15, 4.4, fill) +
    c(-8, -2.4 + dy, 3, fill) + c(-8, 2.4 + dy, 3, fill) + c(8, -2.4 + dy, 3, fill) + c(8, 2.4 + dy, 3, fill);
  return shape(1.1, P.boneS) + shape(0, P.bone);
}

// Klubko o poloměru r se středem (0, 0)
export function yarn(r, col, shade, light) {
  const L = (v) => n(v * r);
  return (
    c(0, 0, r, col) +
    path(`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${L(0.55)} ${r} 0 0 0 0 ${-r}Z`, shade) +
    stroke(`M${L(-0.9)} ${L(-0.2)} Q${L(-0.1)} ${L(-0.9)} ${L(0.7)} ${L(-0.7)} M${L(-0.95)} ${L(0.25)} Q${L(0)} ${L(-0.55)} ${L(0.95)} ${L(-0.2)} M${L(-0.8)} ${L(0.6)} Q${L(0.1)} ${L(-0.1)} ${L(0.95)} ${L(0.3)}`, light, n(r * 0.11)) +
    stroke(`M${L(-0.3)} ${L(-0.95)} Q${L(0.5)} ${L(0)} ${L(0.1)} ${L(0.98)} M${L(0.15)} ${L(-0.98)} Q${L(0.9)} ${L(0)} ${L(0.55)} ${L(0.82)}`, light, n(r * 0.11), ' opacity=".8"') +
    c(L(-0.45), L(-0.5), L(0.14), P.white, ' opacity=".5"')
  );
}

// Klubko zavěšené na vlastní niti
function hangingYarn(x, len, r, col, shade, light, sw = 0) {
  const body = line(x, 0, x, len + 1, col, 1.2) + at(x, len + r, 1, yarn(r, col, shade, light));
  return sw ? g('', body + swing(x, 0, sw, 3.8)) : body;
}

export default {
  icon: { w: 48, h: 48, svg: at(5.2, 1.4, 1.04, dog()) },
  left: {
    w: 104, h: 56,
    svg: at(2, 12, 1, dog(true)) + at(40, 42, 1, bowl()) + at(72, 14, 1, cat()),
  },
  right: {
    w: 56, h: 56,
    svg:
      hangingYarn(16, 22, 9.5, P.teal, P.tealS, P.tealL, 4) +
      hangingYarn(42, 9, 7.5, P.coral, P.coralS, P.coralL),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 118 Q80 110 160 115 T320 112 V128 H0Z', P.white, ' opacity=".35"') +
      paw(18, 56, 0.9, P.paw, ' opacity=".14"') + paw(30, 38, 0.9, P.paw, ' opacity=".14"') +
      paw(48, 26, 0.9, P.paw, ' opacity=".14"') + paw(276, 30, 0.9, P.paw, ' opacity=".14"') +
      paw(292, 46, 0.9, P.paw, ' opacity=".14"') +
      at(50, 40, 1.9, dog(true)) +
      at(126, 98, 1.45, bowl()) +
      at(184, 46, 1.8, cat(true)) +
      g('translate(98 117) rotate(-8)', at(0, 0, 1.05, bone())) +
      at(254, 108, 1, yarn(10, P.teal, P.tealS, P.tealL)) +
      stroke('M262 114 Q272 122 282 117 Q290 113 298 120', P.teal, 1.3),
  },
};
