import { c, el, rect, poly, path, line, g, at, swing } from './_shapes.js';

const P = {
  red: '#C62F3A', redS: '#A2232D', redD: '#7E1720', glass: '#BFE0F0', tire: '#24323A', hub: '#C9D3DA',
  tree: '#2F8A55', treeS: '#236B41', trunk: '#7A4A2A', rope: '#5B3A22',
  gold: '#E8B64C', goldS: '#C2902C', kraft: '#C89A62', kraftS: '#AE814C',
  paper: '#FFFFFF', paperS: '#E3EBF1', cell: '#C5D3DE', ring: '#4A5A66', string: '#9FB4C4',
};

// Dodávka se stromkem na střeše: 62×36, kola na y = 36, jede doprava
function van() {
  return (
    // stromek přivázaný na střeše
    poly('3,10 12,5.4 11,7.2 21,3.2 20,5.2 32,1 33.5,10', P.tree) +
    poly('3,10 12,8.2 33.5,7 33.5,10', P.treeS) +
    rect(33.5, 5, 4, 3.6, P.trunk) +
    line(14, 4.6, 14, 10, P.rope, 1.2) + line(26, 2.8, 26, 10, P.rope, 1.2) +
    // korba a kabina
    rect(2, 10, 41, 19, P.red, 2) +
    path('M41 14 L51 14 Q54.5 14 56.5 18 L60.5 24.5 Q61 25.5 61 27 L61 30 L41 30Z', P.red) +
    path('M45 16.5 L51 16.5 Q53 16.5 54.4 19.4 L56.3 23.5 L45 23.5Z', P.glass) +
    rect(2, 25, 59, 5, P.redS) +
    line(43, 14.5, 43, 29.5, P.redD, 1) +
    // mašle jako na dárku
    rect(20, 10, 3, 15, P.gold) + rect(2, 16.4, 41, 2.6, P.gold) +
    el(18.6, 17.6, 3.4, 2, P.goldS, -25) + el(24.4, 17.6, 3.4, 2, P.goldS, 25) + c(21.5, 17.7, 1.6, P.goldS) +
    rect(58.4, 26, 3, 2.2, P.gold) + rect(1, 25.8, 2, 2.4, P.redD) +
    // kola
    c(14, 31, 5.2, P.tire) + c(14, 31, 2.2, P.hub) +
    c(50, 31, 5.2, P.tire) + c(50, 31, 2.2, P.hub)
  );
}

// Balík: x = levý okraj, bottom = spodek
function parcel(x, bottom, w, h, body, shade, ribbon) {
  const y = bottom - h;
  const mid = x + w / 2;
  return (
    rect(x, y + 4, w, h - 4, body) + rect(x + w * 0.58, y + 4, w * 0.42, h - 4, shade) +
    rect(x - 1, y, w + 2, 4.5, body) + rect(x + w * 0.58, y, w * 0.42 + 1, 4.5, shade) +
    rect(mid - 1.5, y, 3, h, ribbon) +
    el(mid - 3.2, y - 1.6, 3.4, 2, ribbon, -25) + el(mid + 3.2, y - 1.6, 3.4, 2, ribbon, 25) + c(mid, y - 0.8, 1.6, ribbon)
  );
}

// List kalendáře: 26×28, stojí na y = 28
function calendar() {
  let cells = '';
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 5; k++) {
      const hit = r === 3 && k === 2;
      cells += rect(4 + k * 4.2, 13 + r * 3.7, 2.6, 2.6, hit ? P.red : P.cell, 0.4);
    }
  }
  return (
    rect(1, 3, 24, 25, P.paper, 2) + rect(14, 3, 11, 25, P.paperS, 2) + rect(14, 3, 3, 25, P.paperS) +
    rect(1, 3, 24, 7, P.red, 2) + rect(1, 6, 24, 4, P.red) + rect(14, 3, 11, 7, P.redS, 2) + rect(14, 6, 11, 4, P.redS) +
    rect(6, 0, 2.4, 6, P.ring, 1.2) + rect(17.6, 0, 2.4, 6, P.ring, 1.2) +
    cells
  );
}

function bell(x, len, sw = 0) {
  const y = len;
  const content =
    line(x, 0, x, y, P.string, 1) +
    path(`M${x - 7} ${y + 15} Q${x - 7} ${y + 3} ${x} ${y + 2} Q${x + 7} ${y + 3} ${x + 7} ${y + 15} L${x + 8.5} ${y + 17} L${x - 8.5} ${y + 17}Z`, P.gold) +
    path(`M${x} ${y + 2} Q${x + 7} ${y + 3} ${x + 7} ${y + 15} L${x + 8.5} ${y + 17} L${x} ${y + 17}Z`, P.goldS) +
    c(x, y + 18.5, 2, P.goldS) +
    el(x - 3.4, y + 1, 3.6, 2.1, P.red, 20) + el(x + 3.4, y + 1, 3.6, 2.1, P.red, -20) + c(x, y + 1.2, 1.6, P.redS);
  return sw ? g('', content + swing(x, 0, sw, 3.6)) : content;
}

const ground = path('M0 116 Q70 108 150 114 T320 112 V128 H0Z', '#FFFFFF');

export default {
  icon: { w: 48, h: 48, svg: at(1.5, 11, 0.72, van()) },
  left: { w: 100, h: 56, svg: at(3, 12.8, 1.2, van()) + parcel(84, 56, 14, 12, P.kraft, P.kraftS, P.red) },
  right: { w: 62, h: 56, svg: at(3, 28, 1, calendar()) + bell(46, 8, 4) },
  card: {
    w: 320, h: 128,
    svg:
      ground +
      at(10, 52.4, 2.1, van()) +
      parcel(152, 128, 30, 24, P.kraft, P.kraftS, P.red) +
      parcel(158, 104, 18, 14, P.red, P.redS, P.gold) +
      parcel(188, 128, 20, 16, P.kraft, P.kraftS, P.red) +
      at(220, 77.6, 1.8, calendar()) +
      bell(250, 12, 4),
  },
};
