import { c, el, rect, poly, path, line, stroke, g, at, star, swing } from './_shapes.js';

const P = {
  box: '#D49B54', boxS: '#B47C3C', rim: '#E2B06E', inner: '#6E4520', flap: '#E6B777', flapS: '#C68A46',
  mint: '#94DCCB', mintS: '#5FBCA6', ink: '#1C2024', inkS: '#2E353C', yellow: '#FFD43B', yellowS: '#F0B400',
  coral: '#FF6B57', coralS: '#E0503D', white: '#FFFFFF', whiteS: '#DADAD2', label: '#FFFDF6', string: '#1C2024',
};

// Jemné zablikání třpytu (skupina musí mít počátek ve středu třpytu)
const twinkle = (dur = 2.4, begin = 0) =>
  `<animateTransform attributeName="transform" type="scale" values="1;.55;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" additive="sum"/>`;

// Čtyřcípý třpyt se středem (cx, cy)
function sparkle(cx, cy, R, col = P.yellow, shade = P.yellowS, anim = 0) {
  const k = Math.round(R * 2.13) / 10;
  const s = star(0, 0, R, R * 0.3, col, 4) + path(`M0 ${-R} L${k} ${-k} L${R} 0 L0 0Z M0 ${R} L${-k} ${k} L${-R} 0 L0 0Z`, shade);
  return g(`translate(${cx} ${cy})`, anim ? g('', s + twinkle(anim, Math.round((cx % 1.7) * 10) / 10)) : s);
}

// Bota (tenisky) 26×13, podrážka na y = 13, špička vpravo
export function sneaker() {
  return (
    path('M2 10.6 V4 Q2 2 4 2 L8.8 2.4 L10.6 0.8 Q11.8 1 12.2 2.4 L17 6.2 Q23.6 6.8 25.2 10.6Z', P.coral) +
    path('M16 5.4 L17 6.2 Q23.6 6.8 25.2 10.6 H16Z', P.coralS) +
    path('M2 10.6 V5 Q5.4 5.2 6.6 10.6Z', P.coralS) +
    el(5.8, 2.4, 3, 0.8, P.ink, 4, ' opacity=".7"') +
    stroke('M11.6 3.6 L13.2 2.2 M13.2 5 L14.8 3.6 M14.8 6.4 L16.4 5', P.white, 1) +
    path('M1 10.2 H24.4 Q26.6 10.2 26 12 Q25.6 13 24 13 H2.4 Q1 13 1 11.6Z', P.white) +
    path('M15 10.2 H24.4 Q26.6 10.2 26 12 Q25.6 13 24 13 H15Z', P.whiteS)
  );
}

// Otevřená krabice 48×40 s hedvábným papírem, stojí na y = 40. item = obsah, který vykukuje.
export function parcel(item = '') {
  return (
    poly('8,16 40,16 36,10 12,10', P.inner) +
    poly('8,16 12,10 6,3 2,9', P.flap) +
    poly('40,16 36,10 42,3 46,9', P.flapS) +
    path('M11 16 L12.6 6.4 Q15.4 8.4 17.6 7.6 L21 1.4 Q23 6 26.6 6.4 L32 2.6 Q32.4 7.6 35.6 9.4 L37 16Z', P.mintS) +
    stroke('M21 1.4 L22 6 M32 2.6 L31.2 6.4', P.white, 0.7, ' opacity=".45"') +
    item +
    path('M9.6 16 Q10 11.4 12.6 10.4 L15.6 4.6 Q18.6 10 23.4 10.6 Q26.4 9.4 28.6 10.4 L35 6 Q35.4 11.4 38.4 16Z', P.mint) +
    stroke('M15.6 4.6 L17.4 10.6 M35 6 L32.6 11.4', P.white, 0.7, ' opacity=".6"') +
    rect(8, 16, 32, 24, P.box) + rect(26.6, 16, 13.4, 24, P.boxS) +
    rect(8, 16, 32, 1.6, P.rim) + rect(26.6, 16, 13.4, 1.6, P.flapS) +
    rect(11.5, 27, 11, 8, P.label, 0.8) +
    line(13.6, 29.8, 20.4, 29.8, P.ink, 1.1, ' opacity=".55"') + line(13.6, 32.4, 18, 32.4, P.ink, 1.1, ' opacity=".35"')
  );
}

// Zavřený balík: x, spodek, šířka, výška
function closedBox(x, bottom, w, h) {
  const y = bottom - h;
  return (
    rect(x, y, w, h, P.box, 1) + rect(x + w * 0.58, y, w * 0.42, h, P.boxS, 1) + rect(x + w * 0.58, y, w * 0.2, h, P.boxS) +
    rect(x + w / 2 - 1.6, y, 3.2, h * 0.42, P.rim) +
    rect(x - 0.6, y, w + 1.2, 2, P.rim, 0.6) + rect(x + w * 0.58, y, w * 0.42 + 0.6, 2, P.flapS, 0.6)
  );
}

// Cenovka 14×22, dírka v (7, 5)
export function tag() {
  return (
    path('M7 0 L13.5 5 V20 Q13.5 22 11.5 22 H2.5 Q0.5 22 0.5 20 V5Z', P.inkS) +
    path('M7 0 L13.5 5 V20 Q13.5 22 11.5 22 H7Z', P.ink) +
    c(7, 5, 1.6, P.yellow) +
    star(7, 13.4, 4.2, 1.8, P.yellow, 5)
  );
}

// Visící cenovka: x, délka provázku, natočení
function hangingTag(x, len, rot = 0, s = 1, sw = 0) {
  const content =
    line(x, 0, x, len, P.string, 0.9, ' opacity=".5"') +
    g(`rotate(${rot} ${x} ${len})`, at(x - 7 * s, len - 5 * s, s, tag()));
  return sw ? g('', content + swing(x, 0, sw, 4)) : content;
}

// Cenovka uvázaná na provázku k pravé chlopni (souřadnice krabice)
const tiedTag = (rot = 14, s = 1) =>
  stroke('M45 8.6 Q50 12 49.4 18.6', P.string, 0.9 * s, ' opacity=".6"') +
  g(`rotate(${rot} 49.4 18.6)`, at(49.4 - 7 * s, 18.6 - 5 * s, s, tag()));

// Bota vykukující z krabice (souřadnice krabice)
const peek = g('rotate(-12 24 8)', at(11, -4.6, 1, sneaker()));

export default {
  icon: {
    w: 48, h: 48,
    svg: at(0, 8, 1, parcel()) + sparkle(39.5, 6.5, 6.5) + sparkle(9, 4.5, 3.2, P.ink, P.inkS),
  },
  left: {
    w: 80, h: 56,
    svg: sparkle(7, 13, 5, P.yellow, P.yellowS, 2.6) + sparkle(16, 4.5, 2.6, P.ink, P.inkS) + at(8, 10.4, 1.15, parcel(peek) + tiedTag()),
  },
  right: {
    w: 56, h: 56,
    svg: hangingTag(16, 10, -8, 1, 4) + hangingTag(40, 4, 9, 0.85) + sparkle(46, 40, 4.2) + sparkle(28, 46, 2.4, P.ink, P.inkS),
  },
  card: {
    w: 320, h: 128,
    svg:
      rect(0, 122, 320, 6, P.ink, 0, ' opacity=".07"') +
      closedBox(40, 124, 36, 28) + closedBox(78, 124, 24, 18) + closedBox(46, 96, 24, 18) +
      at(108, 33, 2.25, parcel(peek) + tiedTag(12, 0.6)) +
      closedBox(236, 124, 30, 23) + closedBox(268, 124, 18, 14) +
      sparkle(116, 32, 9, P.yellow, P.yellowS, 2.8) + sparkle(98, 52, 4, P.ink, P.inkS) + sparkle(232, 36, 5, P.ink, P.inkS) +
      hangingTag(254, 16, -6, 1.25, 3) + hangingTag(282, 6, 8, 1.05) +
      sparkle(290, 84, 6, P.yellow, P.yellowS) + sparkle(30, 46, 4, P.yellow, P.yellowS),
  },
};
