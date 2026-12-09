import { c, el, rect, path, stroke, g, at, swing } from './_shapes.js';

const P = {
  beer: '#E8921C', beerS: '#C9730E', dimple: '#F4AE3E', dimpleS: '#DC861A',
  glass: '#FFF1CC', glassS: '#F7DC9C', base: '#F8D27E',
  foam: '#FFFFFF', foamS: '#F3E4C6', bubble: '#FFE3A0',
  wood: '#A8642E', woodS: '#874D22', woodL: '#C27B40', woodD: '#6E3B17', hoop: '#4A2E1A', hoopS: '#38220F',
  hop: '#8CC63F', hopS: '#6A9E2C', hopM: '#7BB535', hopL: '#A9D65C',
  vine: '#4E7A22', leaf: '#5E9A2E', leafS: '#4A7F22', white: '#FFFFFF',
};

const n = (v) => Math.round(v * 10) / 10;

// Bublinka stoupající v pivu o h jednotek
const bubble = (x, y, r, h, dur, begin) =>
  g('',
    c(x, y, r, P.bubble) +
    `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${-h}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>` +
    `<animate attributeName="opacity" values="0;1;1;0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`);

// Půllitr s ďolíky 36×46, stojí na y = 46, ucho vpravo
export function mug(bubbles = false) {
  let dimples = '';
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 3; k++) {
      dimples += rect(3.2 + k * 7, 15.6 + r * 6.4, 5.6, 5, k === 2 ? P.dimpleS : P.dimple, 2.2);
    }
  }
  return (
    // ucho
    path('M24 16 H29.5 Q36 16 36 23 V32 Q36 39 29.5 39 H24 V35 H29 Q32 35 32 32 V23 Q32 20 29 20 H24Z', P.glass) +
    path('M34 18.4 Q36 20 36 23 V32 Q36 37 32 38.6 Q34 36 34 32Z', P.glassS) +
    // sklo, pivo, ďolíky
    path('M0.5 11 H25.5 L26.5 46 H-0.5Z', P.glass) +
    path('M2 12 H24 L24.8 41 H1.2Z', P.beer) +
    path('M17.2 12 H24 L24.8 41 H17.2Z', P.beerS) +
    dimples +
    path('M1.2 41 H24.8 L25 43.6 H1Z', P.base) +
    path('M3 15 H4.6 L4.4 38 H2.6Z', P.white, ' opacity=".55"') +
    (bubbles ? bubble(9, 38, 0.8, 24, 2.6, 0) + bubble(14, 36, 0.7, 22, 3.1, 1.2) : '') +
    // pěna
    path('M-1 8 H27 V14 Q24 13 22 15 Q20.5 17.5 19 14.5 Q15 13.6 11 14.6 Q6 13 1 14.4 Q-1 14 -1 12Z', P.foam) +
    c(3, 7.6, 4.2, P.foam) + c(9.5, 5.2, 4.8, P.foam) + c(16.5, 5, 4.8, P.foam) + c(22.6, 7.4, 4.4, P.foam) +
    path('M21 10 Q26 9.6 27 8 V14 Q24 13 22 15 Q20.5 17.5 19 14.5 Q20 12 21 10Z', P.foamS) +
    c(23, 7, 2.2, P.foamS) +
    el(7.5, 3.8, 1.8, 1, P.white) + c(5, 10, 0.8, P.foamS) + c(13, 9.5, 0.7, P.foamS)
  );
}

// Šiška chmele, stopka v (0, 0), šiška dlouhá asi 17
export function hop() {
  const sc = (x, y, w, h, fill) =>
    path(`M${n(x - w)} ${n(y)} Q${n(x - w)} ${n(y + h * 0.75)} ${n(x)} ${n(y + h)} Q${n(x + w)} ${n(y + h * 0.75)} ${n(x + w)} ${n(y)}Z`, fill);
  return (
    stroke('M0 0 V3', P.vine, 1) +
    sc(0, 12, 2.2, 5, P.hopS) +
    sc(-1.8, 9.6, 2.4, 5.4, P.hop) + sc(1.8, 9.6, 2.4, 5.4, P.hopS) +
    sc(-3.2, 6.6, 2.4, 5.6, P.hop) + sc(0, 7, 2.5, 5.8, P.hopM) + sc(3.2, 6.6, 2.4, 5.6, P.hopS) +
    sc(-2, 3.4, 2.6, 5.8, P.hop) + sc(2, 3.4, 2.6, 5.8, P.hopS) +
    sc(0, 1.6, 2.2, 4.2, P.hopM) +
    path('M-2.4 6 Q-3 8 -2 9.8', P.hopL, ' opacity=".7"')
  );
}

// Trojlaločný list chmele, řapík v (0, 0), list dolů
function hopLeaf(s = 1) {
  return at(0, 0, s,
    stroke('M0 0 V3', P.vine, 1) +
    path('M0 2.5 Q-4 2 -6 5 Q-9.5 6 -10.5 10 Q-7.5 9.4 -5.6 10.6 Q-5 15 0 18 Q5 15 5.6 10.6 Q7.5 9.4 10.5 10 Q9.5 6 6 5 Q4 2 0 2.5Z', P.leaf) +
    path('M0 2.5 Q4 2 6 5 Q9.5 6 10.5 10 Q7.5 9.4 5.6 10.6 Q5 15 0 18Z', P.leafS) +
    stroke('M0 3 V15 M0 8 L-6 7 M0 8 L6 7', P.hopL, 0.6, ' opacity=".55"'));
}

// Dřevěný soudek 26×30, stojí na y = 30
export function barrel() {
  const hoop = (y, b) =>
    path(`M${n(2.2 - b)} ${y} H${n(23.8 + b)} L${n(23.8 + b + (b ? 0 : 0.2))} ${y + 2} H${n(2.2 - b - (b ? 0 : 0.2))}Z`, P.hoop) +
    path(`M17 ${y} H${n(23.8 + b)} V${y + 2} H17Z`, P.hoopS);
  return (
    path('M3 1 Q-1 15.5 3 30 H23 Q27 15.5 23 1Z', P.wood) +
    path('M17 1 H23 Q27 15.5 23 30 H17Z', P.woodS) +
    stroke('M8.5 1.5 Q6.8 15.5 8.5 29.5 M13 1.5 V29.5', P.woodD, 0.7, ' opacity=".5"') +
    stroke('M21 1.5 Q23.2 15.5 21 29.5', P.woodD, 0.7, ' opacity=".5"') +
    hoop(3, 0) + hoop(10, 1.4) + hoop(19, 1.4) + hoop(26, 0) +
    el(13, 1, 10, 2, P.woodL) + el(13, 1.2, 7.6, 1.2, P.woodS) +
    path('M4.6 6 Q3.4 12 4 17', 'none', ` stroke="${P.white}" stroke-width="1.2" stroke-linecap="round" opacity=".35"`)
  );
}

// Snítek chmele: dvě šišky rozevřené ze společné stopky, nad nimi list; stojí na y = 0, šířka asi 26
function sprig() {
  return (
    g('translate(13 -18) rotate(180)', hopLeaf(0.85)) +
    stroke('M9.5 -15 Q13 -20 16.5 -15', P.vine, 1.1) +
    g('translate(9.5 -15) rotate(46)', hop()) +
    g('translate(16.5 -15) rotate(-46)', hop())
  );
}

// Chmelová réva vedená po horním okraji, šišky visí dolů
function bine(w, cones, leaves) {
  const ys = (x) => n(2 + Math.sin(x / 9) * 1.4);
  let d = `M-2 ${ys(-2)}`;
  for (let x = 4; x <= w + 2; x += 6) d += ` L${x} ${ys(x)}`;
  return (
    stroke(d, P.vine, 1.4) +
    leaves.map(([x, rot, s]) => g(`translate(${x} ${ys(x)}) rotate(${rot})`, hopLeaf(s))).join('') +
    cones.map(([x, len, s, sw]) => {
      const y0 = ys(x);
      const body = stroke(`M${x} ${y0} Q${x + 1.5} ${n(y0 + len / 2)} ${x} ${n(y0 + len)}`, P.vine, 0.9) + at(x, y0 + len, s, hop());
      return sw ? g('', body + swing(x, y0, sw, 4.4)) : body;
    }).join('')
  );
}

export default {
  icon: { w: 48, h: 48, svg: at(6.3, 1.5, 1, mug()) },
  left: {
    w: 100, h: 56,
    svg: at(2, 26, 1, barrel()) + at(34, 10, 1, mug(true)) + at(70, 56, 1, sprig()),
  },
  right: {
    w: 70, h: 56,
    svg: bine(70, [[10, 12, 1, 3], [27, 26, 1.1], [33, 8, 0.85], [52, 18, 1.15, 4], [64, 6, 0.8]], [[18, 30, 0.9], [42, -25, 1], [60, 20, 0.75]]),
  },
  card: {
    w: 320, h: 128,
    svg:
      rect(0, 116, 320, 12, P.wood) + rect(0, 114, 320, 3, P.woodL) + rect(0, 117, 320, 1, P.woodS) +
      bine(320,
        [[20, 22, 1.3], [40, 40, 1.4], [70, 26, 1.3], [258, 26, 1.3, 4], [280, 12, 1.1], [298, 36, 1.4]],
        [[8, 20, 1.1], [56, -20, 1.2], [96, 30, 1], [230, -30, 1], [268, 20, 1.2], [316, -10, 1.1]]) +
      at(48, 63, 1.7, barrel()) +
      at(116, 34, 1.75, mug(true)) +
      at(186, 47, 1.45, mug()) +
      at(244, 114, 1.5, sprig()),
  },
};
