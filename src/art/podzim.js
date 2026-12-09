import { c, el, poly, path, stroke, line, g, at, swing } from './_shapes.js';

const P = {
  yellow: '#F6D06B', yellowS: '#E0B44A', teal: '#2A9D8F', tealS: '#1F7A6F',
  face: '#3B1806', stick: '#7A4A2A', string: '#FFF1E0',
  cap: '#4A200A', capS: '#371707', gill: '#E8D29A', stem: '#F3E2C0', stemS: '#D9C49C',
  nut: '#6A2A0E', nutS: '#4F1E09', hilum: '#E8C99A', husk: '#8DB84A', huskS: '#6E9636',
  orange: '#F2A93B', orangeS: '#D98A1E', red: '#D9541E', redS: '#B8410F', vein: '#FFF1E0',
  ground: '#6A2A0C', white: '#FFFFFF',
};

const bow = (x, y, color) =>
  poly(`${x - 3.6},${y - 2.3} ${x},${y} ${x - 3.6},${y + 2.3}`, color) + poly(`${x + 3.6},${y - 2.3} ${x},${y} ${x + 3.6},${y + 2.3}`, color);

// Papírový drak 36×40 s obličejem a ocasem z mašliček (ocas dlouhý tail jednotek)
export function kite(tail = 30) {
  const t = 40 + tail;
  const q = tail / 3;
  return (
    stroke(`M18 40 Q12 ${40 + q} 18 ${40 + 2 * q} Q24 ${40 + 2.6 * q} 17 ${t}`, P.string, 0.9, ' opacity=".8"') +
    bow(15.5, 40 + q * 0.8, P.teal) + bow(19.5, 40 + q * 1.9, P.orange) + bow(19, 40 + q * 2.7, P.string) +
    poly('18,0 2,14 18,14', P.yellow) + poly('18,0 34,14 18,14', P.tealS) +
    poly('2,14 18,40 18,14', P.teal) + poly('34,14 18,40 18,14', P.yellowS) +
    stroke('M18 0 V40 M2 14 H34', P.stick, 0.8, ' opacity=".55"') +
    c(13, 17.5, 1.7, P.face) + c(23, 17.5, 1.7, P.face) +
    stroke('M12.5 23 Q18 28 23.5 23', P.face, 1.4)
  );
}

// Hřib 28×30
export function mushroom() {
  return (
    path('M9 30 Q7 20 10 13 H18 Q21 20 19 30Z', P.stem) +
    path('M14 13 H18 Q21 20 19 30 H14Z', P.stemS) +
    path('M1 15 Q1 2 14 1.5 Q27 2 27 15 Q14 18 1 15Z', P.cap) +
    path('M14 1.5 Q27 2 27 15 Q20.5 16.8 14 17Z', P.capS) +
    path('M3 15.4 Q14 18.2 25 15.4 Q14 20.4 3 15.4Z', P.gill) +
    el(8, 6.5, 3.4, 1.7, P.white, -28, ' opacity=".28"')
  );
}

// Ostnatá slupka a kaštan před ní, 30×20
export function chestnut() {
  let spikes = '';
  for (let i = 0; i < 16; i++) {
    const a = (i * 22.5 * Math.PI) / 180;
    spikes += `M${(10 + 6 * Math.cos(a)).toFixed(1)} ${(10.5 + 6 * Math.sin(a)).toFixed(1)} L${(10 + 9 * Math.cos(a)).toFixed(1)} ${(10.5 + 9 * Math.sin(a)).toFixed(1)}`;
  }
  return (
    stroke(spikes, P.husk, 1.1) +
    c(10, 10.5, 6.8, P.huskS) + c(9.2, 9.7, 6, P.husk) +
    at(8, 3, 1,
      path('M12 2 Q20 4 20 12 Q20 17 12 17 Q4 17 4 12 Q4 4 12 2Z', P.nut) +
      path('M12 2 Q20 4 20 12 Q20 17 12 17Z', P.nutS) +
      path('M5.4 13.4 Q12 11.4 18.6 13.4 Q18 17 12 17 Q6 17 5.4 13.4Z', P.hilum) +
      el(9, 7, 2, 1.2, P.white, -30, ' opacity=".45"'))
  );
}

// Javorový list 24×24 (řapík dole)
export function maple(color, shade) {
  return (
    stroke('M12 16 V24', P.stick, 1.1) +
    poly('12,0 14,5 17.5,3 16.5,8.5 22.5,7.5 19.5,12 22,14.5 15.5,15.5 16.5,19.5 12,17 7.5,19.5 8.5,15.5 2,14.5 4.5,12 1.5,7.5 7.5,8.5 6.5,3 10,5', color) +
    poly('12,0 14,5 17.5,3 16.5,8.5 22.5,7.5 19.5,12 22,14.5 15.5,15.5 16.5,19.5 12,17', shade) +
    stroke('M12 17 V4 M12 13 L19 9 M12 13 L5 9', P.vein, 0.6, ' opacity=".45"')
  );
}

// Dubový list 14×26
export function oak(color, shade) {
  return (
    path('M7 0 Q10 2 9 5 Q12 6 11 9 Q14 11 11.5 13.5 Q14 16 10.5 18 Q12 21 8 22 L7.6 26 H6.4 L6 22 Q2 21 3.5 18 Q0 16 2.5 13.5 Q0 11 3 9 Q2 6 5 5 Q4 2 7 0Z', color) +
    path('M7 0 Q10 2 9 5 Q12 6 11 9 Q14 11 11.5 13.5 Q14 16 10.5 18 Q12 21 8 22 L7 22Z', shade) +
    stroke('M7 3 V22', P.vein, 0.6, ' opacity=".45"')
  );
}

const lying = (x, y, rot, content) => g(`translate(${x} ${y}) rotate(${rot})`, content);

export default {
  icon: { w: 48, h: 48, svg: at(3.6, 2, 1.7, maple(P.orange, P.orangeS)) },
  left: {
    w: 102, h: 56,
    svg:
      at(2, 26, 1, mushroom()) +
      at(29, 38, 0.62, mushroom()) +
      at(46, 36, 1, chestnut()) +
      lying(84, 44, 24, at(-12, -12, 1, maple(P.orange, P.orangeS))) +
      lying(97, 50, -60, at(-7, -13, 0.8, oak(P.yellow, P.yellowS))),
  },
  right: {
    w: 70, h: 56,
    svg:
      line(45, 14, 0, 56, P.string, 0.8, ' opacity=".6"') +
      g('', at(29.7, 2, 0.85, kite(23)) + swing(45, 14, 3, 4.6)),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 112 Q80 100 170 110 T320 106 V128 H0Z', P.ground) +
      line(219, 25, 150, 110, P.string, 1, ' opacity=".55"') +
      g('', at(196, 8, 1.3, kite(40)) + swing(219, 26, 3, 5)) +
      at(16, 70, 1.9, mushroom()) +
      at(66, 95, 1.05, mushroom()) +
      at(98, 98, 1.45, chestnut()) +
      lying(160, 112, -18, at(-12, -12, 1.3, maple(P.red, P.redS))) +
      lying(248, 111, 30, at(-7, -13, 1.2, oak(P.yellow, P.yellowS))) +
      lying(292, 114, 70, at(-12, -12, 1.1, maple(P.orange, P.orangeS))) +
      lying(120, 40, 35, at(-12, -12, 0.9, maple(P.yellow, P.yellowS))),
  },
};
