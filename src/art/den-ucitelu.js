import { c, el, rect, poly, path, line, stroke, g, at, swing } from './_shapes.js';

const P = {
  navy: '#34468A', navyS: '#26356B', red: '#D9472B', redS: '#B23720', teal: '#2A9D8F', tealS: '#1F7A6F',
  mustard: '#E9B949', mustardS: '#C9992E', pages: '#FBF7EC', pagesS: '#E4DCC6', band: '#FFFFFF',
  apple: '#E04A3A', appleS: '#B83226', leaf: '#5DAE45', stem: '#5A3818',
  pencilL: '#F8D46A', pencil: '#F6C744', pencilS: '#D9A82A', wood: '#F2D3A0', woodS: '#D9B47E', lead: '#3A3A3A',
  ferrule: '#C9CED6', ferruleS: '#A7AEB8', eraser: '#F08A9B',
  sea: '#4F94DB', seaS: '#3674B8', land: '#86C96F', landS: '#68AB55', brass: '#C9973A', brassS: '#A57A28', foot: '#8A5A35', footS: '#6E4527',
  board: '#2F5D4A', boardS: '#284F3F', frame: '#B9824A', frameS: '#946436', chalk: '#F3F1E7', nail: '#6E7690', string: '#8A90A8',
  desk: '#B9824A', deskL: '#CC9660', white: '#FFFFFF',
};

const n = (v) => Math.round(v * 10) / 10;

// Kniha naležato hřbetem k nám: levý horní roh (x, y), w × h
function book(x, y, w, h, col, sh) {
  return (
    rect(x, y, w, h, col, 1.2) +
    rect(x + w * 0.62, y, w * 0.38, h, sh, 1.2) + rect(x + w * 0.62, y, 2, h, sh) +
    rect(x + w - 3.4, y + 1.2, 2.6, h - 2.4, P.pagesS) +
    rect(x + 4, y, 1.3, h, P.band, 0, ' opacity=".55"') + rect(x + 6.6, y, 1.3, h, P.band, 0, ' opacity=".55"') +
    rect(x + w * 0.3, y + h * 0.32, w * 0.22, h * 0.36, P.band, 0.6, ' opacity=".35"')
  );
}

// Jablko 18 × 19, spodek na y = 19
export function apple() {
  return (
    path('M9 4.6 C4 1.4 0 4.6 0 10 C0 15.4 4 19.4 9 18 C14 19.4 18 15.4 18 10 C18 4.6 14 1.4 9 4.6Z', P.apple) +
    path('M9 4.6 C14 1.4 18 4.6 18 10 C18 15.4 14 19.4 9 18 C12 15.6 13 10 11.2 5.2Z', P.appleS) +
    stroke('M9 5.4 Q9.2 2.4 10.6 0.6', P.stem, 1.4) +
    el(13.4, 2.6, 3.4, 1.6, P.leaf, -24) +
    el(4.4, 8, 1.4, 2.4, P.white, 25, ' opacity=".5"')
  );
}

// Hromádka tří knih s jablkem: 40 × 44, stojí na y = 0, levý okraj x = 0
export function books() {
  return (
    book(0, -9, 40, 9, P.navy, P.navyS) +
    book(3, -17.5, 34, 8.5, P.red, P.redS) +
    book(1, -25.5, 37, 8, P.mustard, P.mustardS) +
    at(10, -44.5, 1, apple())
  );
}

// Tužka naležato hrotem doprava: levý horní roh (0, 0), délka len, tloušťka 7
export function pencil(len = 44) {
  const b = len - 9;
  return (
    rect(0, 0, 5, 7, P.eraser, 1.2) +
    rect(4.5, 0, 5.5, 7, P.ferrule) + rect(4.5, 4, 5.5, 3, P.ferruleS) +
    rect(10, 0, b - 10, 2.4, P.pencilL) + rect(10, 2.4, b - 10, 2.3, P.pencil) + rect(10, 4.7, b - 10, 2.3, P.pencilS) +
    poly(`${b},0 ${b},7 ${len},3.5`, P.wood) + poly(`${b},3.5 ${b},7 ${len},3.5`, P.woodS) +
    poly(`${n(len - 3.2)},2 ${n(len - 3.2)},5 ${len},3.5`, P.lead)
  );
}

// Glóbus na stojánku: 30 × 44, stojí na y = 0, střed x = 0
export function globe() {
  const cx = 0, cy = -27, r = 12;
  return (
    path('M-9 0 Q-9 -3.4 0 -3.6 Q9 -3.4 9 0Z', P.foot) + path('M1 -3.6 Q9 -3.4 9 0 L1 0Z', P.footS) +
    rect(-1.3, -12, 2.6, 8.6, P.brassS) +
    c(cx, cy, r, P.sea) +
    path(`M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${r * 0.5} ${r} 0 0 0 ${cx} ${cy - r}Z`, P.seaS) +
    path('M-8 -34.5 Q-5 -37.4 -1 -36 Q1.4 -33.6 -1.4 -31.8 Q-0.6 -29 -3.4 -27.6 Q-4.4 -24 -7.6 -24.4 Q-10.6 -27 -10.4 -30.4 Q-10 -33 -8 -34.5Z', P.land) +
    path('M3.2 -27 Q6.6 -28.6 9 -26.4 Q10.6 -23 8.4 -20.4 Q6.6 -18.4 4.6 -19.4 Q2.4 -21.8 3.2 -24.2Z', P.landS) +
    path('M2.6 -37.6 Q5.4 -38.4 7 -36.6 Q6.2 -34.4 3.8 -34.6Z', P.landS) +
    c(-5, -33, 1.6, P.white, ' opacity=".45"') +
    stroke(`M${n(cx - 6.2)} ${n(cy - r - 4)} A${r + 3} ${r + 3} 0 0 1 ${n(cx - 3)} ${n(cy + r + 2.6)}`, P.brass, 2) +
    line(cx - 5.4, cy - r - 4.2, cx - 4.4, cy - r - 1.6, P.brass, 1.8)
  );
}

// Zvětší všechna čísla v cestě (bez oblouků A)
const scaleD = (d, k) => d.replace(/-?\d+(\.\d+)?/g, (m) => n(m * k));

// Křídou: řádek „psacího písma“ bez skutečných písmen, trojúhelník a kružnice; 33 × 23 (y od 1 do 24)
function chalkDrawing(k) {
  let loops = 'M0 6';
  for (let i = 0; i < 5; i++) loops += ' c2 0 4 -3 4 -5 c0 -1.6 -1.6 -1.6 -1.6 0 c0 2.4 2 5 4.2 5';
  const w = Math.max(1, Math.min(1.8, 1.2 * k));
  const ch = (extra) => ` stroke="${P.chalk}" stroke-width="${n(w)}" stroke-linejoin="round"${extra}`;
  return (
    stroke(scaleD(loops, k), P.chalk, w, ' opacity=".75"') +
    path(scaleD('M1 24 L6.5 14 L12 24Z', k), 'none', ch(' opacity=".65"')) +
    c(22 * k, 19 * k, 5 * k, 'none', ch(' opacity=".65"'))
  );
}

// Tabule 52 × 34 s křídovými tahy: levý horní roh (0, 0)
export function board(w = 52, h = 34) {
  const f = Math.max(2.4, w * 0.055);
  const iw = w - 2 * f, ih = h - 2 * f;
  const k = Math.min(iw / 44, ih / 32);
  return (
    rect(0, 0, w, h, P.frame, 1.4) + rect(w * 0.6, 0, w * 0.4, h, P.frameS, 1.4) + rect(w * 0.6, 0, 2, h, P.frameS) +
    rect(f, f, iw, ih, P.board) + rect(f + iw * 0.62, f, iw * 0.38, ih, P.boardS) +
    at(f + (iw - 33 * k) / 2, f + (ih - 23 * k) / 2 - k, 1, chalkDrawing(k)) +
    rect(-1.5, h - 1, w + 3, 3, P.frameS, 1) +
    rect(w * 0.66, h - 3.2, w * 0.16, 2.4, P.chalk, 1)
  );
}

// Tabule zavěšená na hřebíčku v (x, 0)
function hangingBoard(x, top, w, h, sw = 0) {
  const content =
    stroke(`M${n(x - w * 0.36)} ${top + 1} L${x} 3 L${n(x + w * 0.36)} ${top + 1}`, P.string, 1) +
    c(x, 3, 1.6, P.nail) +
    at(x - w / 2, top, 1, board(w, h));
  return sw ? g('', content + swing(x, 3, sw, 5)) : content;
}

export default {
  icon: { w: 48, h: 48, svg: at(4, 46.5, 1, books()) },
  left: {
    w: 106, h: 56,
    svg: at(4, 56, 1, books()) + at(62, 56, 1, globe()) + at(78, 48, 0.62, g('rotate(-14 0 7)', pencil(44))),
  },
  right: {
    w: 64, h: 56,
    svg: hangingBoard(32, 14, 52, 34, 2),
  },
  card: {
    w: 320, h: 128,
    svg:
      at(94, 10, 1, board(132, 86)) +
      rect(0, 112, 320, 16, P.desk) + rect(0, 112, 320, 2.6, P.deskL) +
      at(34, 112, 1.55, books()) +
      at(238, 112, 1.6, globe()) +
      at(118, 104, 1.05, pencil(54)) +
      at(276, 104.4, 0.7, g('rotate(-4)', pencil(40))),
  },
};
