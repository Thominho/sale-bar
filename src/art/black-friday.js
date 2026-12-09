import { c, path, poly, line, stroke, g, at, swing } from './_shapes.js';

const P = { y: '#FFE600', yS: '#D6C100', w: '#FFFFFF', wS: '#D4D4D4', k: '#000000', grey: '#8C8C8C', string: '#7A7A7A' };

// Znak %; holeL/holeR = barva pod levým/pravým kroužkem
function percent(cx, cy, s, ink, holeL, holeR) {
  return (
    line(cx + 4 * s, cy - 6.6 * s, cx - 4 * s, cy + 6.6 * s, ink, 2.4 * s) +
    c(cx - 3.8 * s, cy - 4.4 * s, 3 * s, ink) + c(cx - 3.8 * s, cy - 4.4 * s, 1.35 * s, holeL) +
    c(cx + 3.8 * s, cy + 4.4 * s, 3 * s, ink) + c(cx + 3.8 * s, cy + 4.4 * s, 1.35 * s, holeR)
  );
}

// Cenovka 24×30, očko na (12; 6)
function tag(body, shade, ink) {
  return (
    path('M12 0 L22 8 L22 28 Q22 30 20 30 L4 30 Q2 30 2 28 L2 8Z', body) +
    path('M12 0 L22 8 L22 28 Q22 30 20 30 L12 30Z', shade) +
    c(12, 6, 2.2, P.k) +
    percent(12, 19.5, 1, ink, body, shade)
  );
}

function hangTag(x, len, rot, body, shade, ink, s = 1, sw = 0) {
  const content =
    line(x, 0, x, len, P.string, 1) +
    g(`translate(${x - 12 * s} ${len - 6 * s}) rotate(${rot} ${12 * s} ${6 * s}) scale(${s})`, tag(body, shade, ink));
  return sw ? g('', content + swing(x, 0, sw, 3.4)) : content;
}

// Nákupní taška 30×40, stojí na y = 40
function bag() {
  return (
    stroke('M9 14 Q9 3 15 3 Q21 3 21 14', P.y, 2.4) +
    path('M2 13 L28 13 L29.5 40 L0.5 40Z', P.w) +
    path('M15 13 L28 13 L29.5 40 L15 40Z', P.wS) +
    percent(15, 27, 1, P.k, P.w, P.wS)
  );
}

// Blesk 22×44, stojí na y = 44
function bolt() {
  return poly('14,0 2,25 10.5,25 6,44 21,16 12.5,16 18,0', P.y) + poly('12.5,16 21,16 6,44 10.5,25 11.2,22', P.yS);
}

export default {
  icon: { w: 48, h: 48, svg: g('rotate(-10 24 24)', at(7.8, 3.6, 1.35, tag(P.y, P.yS, P.k))) },
  left: {
    w: 88, h: 56,
    svg: at(4, 16, 1, bag()) + hangTag(48, 10, -8, P.y, P.yS, P.k, 1, 3) + hangTag(74, 18, 7, P.w, P.wS, P.k, 0.85),
  },
  right: {
    w: 62, h: 56,
    svg: at(6, 12, 1, bolt()) + hangTag(44, 10, 6, P.y, P.yS, P.k, 0.9),
  },
  card: {
    w: 320, h: 128,
    svg:
      at(20, 40, 2.2, bag()) +
      at(98, 49, 1.8, bolt()) +
      hangTag(158, 16, -8, P.y, P.yS, P.k, 1.5, 3) +
      hangTag(206, 40, 6, P.w, P.wS, P.k, 1.4) +
      hangTag(248, 12, -4, P.y, P.yS, P.k, 1.3),
  },
};
