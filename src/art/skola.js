import { c, el, rect, poly, path, stroke, at, star } from './_shapes.js';

const P = {
  pencilL: '#F8D46A', pencil: '#F6C744', pencilS: '#D9A82A', wood: '#F2D3A0', woodS: '#D9B47E', lead: '#3A3A3A',
  ferrule: '#C9CED6', ferruleS: '#A7AEB8', eraser: '#F08A9B',
  bag: '#8B5A2B', bagS: '#6E4520', flap: '#A86C34', strap: '#5A3818', buckle: '#E8B64C',
  apple: '#E04A3A', appleS: '#B83226', leaf: '#6DBE45', stem: '#5A3818',
  chalk: '#F3F1E7', ruler: '#E9C46A', rulerS: '#CFA94A', tick: '#6B4E1A',
  cup: '#3D7DCA', cupS: '#2C62A6', cupRim: '#5A93D9',
  tray: '#6E4A2E', trayL: '#8A6040', white: '#FFFFFF',
};

// Tužka hrotem nahoru, 8×50, guma na y = 50
export function pencil() {
  return (
    rect(0, 45, 8, 5, P.eraser, 1.2) +
    rect(0, 39.5, 8, 6, P.ferrule) + rect(4.5, 39.5, 3.5, 6, P.ferruleS) +
    rect(0, 10, 2.7, 30, P.pencilL) + rect(2.7, 10, 2.6, 30, P.pencil) + rect(5.3, 10, 2.7, 30, P.pencilS) +
    poly('0,10 8,10 4,0', P.wood) + poly('4,0 8,10 4,10', P.woodS) +
    poly('4,0 5.3,3.4 2.7,3.4', P.lead)
  );
}

// Pastelka: x, vrchol, délka, barva, stín
function crayon(x, top, len, color, shade) {
  return (
    rect(x, top + 6, 5, len - 6, color) + rect(x + 2.7, top + 6, 2.3, len - 6, shade) +
    poly(`${x},${top + 6} ${x + 5},${top + 6} ${x + 2.5},${top}`, P.wood) +
    poly(`${x + 1.5},${top + 2.2} ${x + 3.5},${top + 2.2} ${x + 2.5},${top}`, color)
  );
}

// Aktovka 40×32, stojí na y = 32
export function satchel() {
  return (
    stroke('M14 7 Q20 -1 26 7', P.strap, 2.6) +
    rect(2, 6, 36, 26, P.bag, 3) +
    rect(24, 6, 11, 26, P.bagS) + rect(30, 6, 8, 26, P.bagS, 3) +
    path('M2 9 Q2 6 5 6 H35 Q38 6 38 9 V20 Q20 24.5 2 20Z', P.flap) +
    path('M24 6 H35 Q38 6 38 9 V20 Q31 22.2 24 22.8Z', P.bag) +
    rect(9, 15, 3.6, 13, P.strap) + rect(27.4, 15, 3.6, 13, P.strap) +
    rect(8.2, 21, 5.2, 4.4, P.buckle, 0.8) + rect(9.4, 22.2, 2.8, 2, P.strap) +
    rect(26.6, 21, 5.2, 4.4, P.buckle, 0.8) + rect(27.8, 22.2, 2.8, 2, P.strap)
  );
}

// Jablko 18×18
export function apple() {
  return (
    c(11.5, 11.5, 6.3, P.appleS) + c(6.5, 11.5, 6.3, P.apple) +
    stroke('M9 6.5 Q9.4 3.4 11 1.6', P.stem, 1.4) +
    el(13, 3.6, 3.2, 1.6, P.leaf, -30) +
    c(5, 8.6, 1.4, P.white, ' opacity=".5"')
  );
}

// Kelímek s pastelkami 22×40
export function crayonCup() {
  return (
    crayon(3, 6, 24, '#E04A3A', '#B83226') +
    crayon(8.5, 0, 26, '#4CAF50', '#36873A') +
    crayon(14, 9, 20, '#F6C744', '#D9A82A') +
    rect(2, 22, 18, 18, P.cup, 2) + rect(11, 22, 9, 18, P.cupS, 2) + rect(11, 22, 4, 18, P.cupS) +
    rect(1, 20.5, 20, 3.2, P.cupRim, 1.2)
  );
}

// Pravítko naležato 60×8
export function ruler() {
  let ticks = '';
  for (let x = 3; x < 58; x += 3.5) ticks += `M${x.toFixed(1)} 0 V${(x - 3) % 7 < 1 ? 3.6 : 2.2}`;
  return rect(0, 0, 60, 8, P.ruler, 1) + rect(0, 5.4, 60, 2.6, P.rulerS) + stroke(ticks, P.tick, 0.7);
}

// Počty křídou „1 + 1 = 2“, 41×13
const sum = () =>
  stroke('M0 3 L3 0 V12 M7 6 H13 M10 3 V9 M17 3 L20 0 V12 M24 4.5 H30 M24 7.5 H30 M34 2 Q36 -0.5 39 1 Q41 3 38.5 6 L34 12 H40.5', P.chalk, 1.4, ' opacity=".6"');

const chalkStar = (cx, cy, R) =>
  star(cx, cy, R, R * 0.45, 'none', 5, -90, ` stroke="${P.chalk}" stroke-width="1.3" stroke-linejoin="round" opacity=".55"`);

export default {
  icon: { w: 48, h: 48, svg: at(4, 6, 1, satchel()) },
  left: {
    w: 104, h: 56,
    svg: at(4, 6, 1, pencil()) + at(16, 24, 1, satchel()) + at(59, 38, 1, apple()) + at(80, 16, 1, crayonCup()),
  },
  right: { w: 64, h: 56, svg: at(8, 22, 1.1, sum()) },
  card: {
    w: 320, h: 128,
    svg:
      at(150, 22, 1.6, sum()) +
      chalkStar(240, 32, 9) +
      at(26, 22, 1.5, stroke('M0 12 L4 0 L8 12 M1.6 8 H6.4 M11.5 0 V12 M11.5 0 H14.5 Q17.5 0 17.5 3 Q17.5 6 14.5 6 H11.5 M14.5 6 Q18.5 6 18.5 9 Q18.5 12 14.5 12 H11.5 M29.5 2 Q28 0 26 0 Q21.5 0 21.5 6 Q21.5 12 26 12 Q28 12 29.5 10', P.chalk, 0.95, ' opacity=".55"')) +
      rect(0, 116, 320, 12, P.tray) + rect(0, 116, 320, 2.5, P.trayL) +
      at(14, 52, 2, satchel()) +
      at(104, 52, 1.6, crayonCup()) +
      at(150, 104.8, 1.4, ruler()) +
      at(245, 87, 1.6, apple()) +
      rect(284, 111.5, 15, 4.5, P.chalk, 2.2) + rect(301, 112.5, 9, 3.5, P.pencil, 1.7),
  },
};
