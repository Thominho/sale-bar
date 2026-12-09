import { c, el, rect, poly, path, line, g, at, star, swing } from './_shapes.js';

const P = {
  cream: '#F7F3EA', creamS: '#DCD3C0', gold: '#E9B949', goldS: '#C4952B', goldL: '#F4D27E',
  red: '#D8435A', redS: '#A92E43', ink: '#2A2F45', inner: '#1C2033', string: '#E9B949', white: '#FFFFFF',
};

// Mašle se středem uzlu (cx, cy), velikost s; smyčky přesahují nad stuhu
function bow(cx, cy, s = 1, col = P.red, shade = P.redS) {
  return at(cx, cy, s,
    poly('-1.2,1 -6.6,10.4 -4.6,9.6 -3.6,12 1,1.6', col) +
    poly('1.2,1 6.6,10.4 4.6,9.6 3.6,12 -1,1.6', shade) +
    path('M0 0 C-2 -6 -9.6 -8.6 -9.6 -3.4 C-9.6 0.4 -4 1.2 0 0Z', col) +
    path('M0 0 C2 -6 9.6 -8.6 9.6 -3.4 C9.6 0.4 4 1.2 0 0Z', shade) +
    path('M-1.4 -0.6 C-3 -3.8 -7.2 -5.4 -7.2 -3.2 C-7.2 -1.4 -4 -0.6 -1.4 -0.6Z', shade) +
    path('M1.4 -0.6 C3 -3.8 7.2 -5.4 7.2 -3.2 C7.2 -1.4 4 -0.6 1.4 -0.6Z', P.inner, ' opacity=".3"') +
    el(-5.6, -5.2, 1.8, 0.8, P.white, -24, ' opacity=".35"') +
    rect(-2.4, -2.4, 4.8, 4.4, col, 1.6) + rect(0, -2.4, 2.4, 4.4, shade, 1.2));
}

// Dárková karta 44×28 se saténovou stuhou a mašlí, levý horní roh v (0, 0)
export function giftCard() {
  return (
    rect(0, 0, 44, 28, P.cream, 3.5) +
    path('M30 0 H40.5 Q44 0 44 3.5 V24.5 Q44 28 40.5 28 H30Z', P.creamS) +
    rect(0, 8.6, 44, 4.4, P.red) + rect(30, 8.6, 14, 4.4, P.redS) +
    rect(27.8, 0, 4.4, 28, P.red) + rect(30, 0, 2.2, 28, P.redS) +
    line(5, 18.6, 17, 18.6, P.ink, 1.5, ' opacity=".28"') + line(5, 22.4, 12.4, 22.4, P.ink, 1.5, ' opacity=".2"') +
    star(20.4, 21.4, 3.4, 1.5, P.gold) +
    bow(30, 10.8, 1.05)
  );
}

// Malá karta vysouvající se z obálky 30×20
const insert = () =>
  rect(0, 0, 30, 20, P.cream, 2.4) + path('M20 0 H27.6 Q30 0 30 2.4 V17.6 Q30 20 27.6 20 H20Z', P.creamS) +
  rect(18.4, 0, 3.2, 20, P.red) + rect(20, 0, 1.6, 20, P.redS) +
  line(4, 6, 12.6, 6, P.ink, 1.4, ' opacity=".28"') + line(4, 9.6, 10, 9.6, P.ink, 1.4, ' opacity=".2"') +
  star(8.4, 14.6, 3, 1.3, P.gold);

// Obálka 44×38 s kartou, stojí na y = 38
export function envelope() {
  return (
    poly('1,16 43,16 22,1', P.goldS) +
    rect(1, 16, 42, 22, P.inner) +
    g('rotate(-7 22 16)', at(7, 2, 1, insert())) +
    poly('0,15 23,28 0,38', P.gold) +
    poly('44,15 21,28 44,38', P.goldS) +
    path('M0 38 L20.4 25.6 Q22 24.6 23.6 25.6 L44 38Z', P.goldL) +
    path('M22 24.8 Q22.8 24.6 23.6 25.6 L44 38 H22Z', P.gold) +
    c(22, 27.4, 3.4, P.red) + c(22.9, 28.2, 1.9, P.redS) + c(21, 26.4, 0.9, P.white, ' opacity=".5"')
  );
}

// Visačka 16×24 s dírkou v (8, 4.6)
function tag(col = P.cream, shade = P.creamS, mark = 'heart') {
  return (
    path('M4 0 H12 L16 4 V22 Q16 24 14 24 H2 Q0 24 0 22 V4Z', col) +
    path('M8 0 H12 L16 4 V22 Q16 24 14 24 H8Z', shade) +
    c(8, 4.6, 1.6, P.ink) +
    (mark === 'heart'
      ? path('M8 18.6 C6.8 17.6 3.8 15.6 3.8 13 C3.8 11.2 6.4 10.4 8 12.2 C9.6 10.4 12.2 11.2 12.2 13 C12.2 15.6 9.2 17.6 8 18.6Z', P.red)
      : star(8, 14.4, 4.4, 1.9, P.cream))
  );
}

// Zavěšená visačka: x, délka provázku, natočení, měřítko, houpání
function hangingTag(x, len, rot = 0, s = 1, sw = 0, col, shade, mark) {
  const content =
    line(x, 0, x, len, P.string, 0.9, ' opacity=".7"') +
    g(`rotate(${rot} ${x} ${len})`, at(x - 8 * s, len - 4.6 * s, s, tag(col, shade, mark)));
  return sw ? g('', content + swing(x, 0, sw, 4.2)) : content;
}

// Dárek: x = levý okraj, bottom = spodek, w × h
function gift(x, bottom, w, h, body, shade, ribbon) {
  const y = bottom - h;
  const mid = x + w / 2;
  return (
    rect(x, y + 4, w, h - 4, body) + rect(x + w * 0.58, y + 4, w * 0.42, h - 4, shade) +
    rect(x - 1, y, w + 2, 4.5, body) + rect(x + w * 0.58, y, w * 0.42 + 1, 4.5, shade) +
    rect(mid - 1.5, y, 3, h, ribbon) +
    el(mid - 3.2, y - 1.6, 3.4, 2, ribbon, -25) + el(mid + 3.2, y - 1.6, 3.4, 2, ribbon, 25) + c(mid, y - 0.8, 1.6, ribbon)
  );
}

const sparkle = (cx, cy, R, col = P.gold) => star(cx, cy, R, R * 0.3, col, 4);

// Karta stojící na hraně, natočená: x levého dolního rohu, spodek, úhel
const standingCard = (x, bottom, rot, s = 1) =>
  g(`rotate(${rot} ${x} ${bottom})`, at(x, bottom - 28 * s, s, giftCard()));

export default {
  icon: {
    w: 48, h: 48,
    svg: g('rotate(-8 24 28)', at(2, 15, 1, giftCard())) + sparkle(41, 7, 4.4) + sparkle(7, 8, 2.6, P.cream),
  },
  left: {
    w: 92, h: 56,
    svg: sparkle(6, 10, 3.6) + at(2, 18, 1, envelope()) + standingCard(40, 55, -7, 0.98) + sparkle(87, 9, 2.6, P.cream),
  },
  right: {
    w: 60, h: 56,
    svg: hangingTag(18, 8, -8, 1, 4) + hangingTag(43, 4, 10, 0.85, 0, P.gold, P.goldS, 'star') + sparkle(50, 44, 3.4, P.cream),
  },
  card: {
    w: 320, h: 128,
    svg:
      sparkle(44, 50, 6) + sparkle(68, 28, 3, P.cream) +
      at(54, 58.5, 1.82, envelope()) +
      standingCard(134, 125, -8, 1.9) +
      gift(232, 128, 26, 22, P.red, P.redS, P.gold) + gift(262, 128, 16, 13, P.gold, P.goldS, P.red) +
      hangingTag(250, 14, -6, 1.35, 3) + hangingTag(279, 6, 9, 1.1, 0, P.gold, P.goldS, 'star') +
      sparkle(290, 84, 5) + sparkle(160, 24, 3.4, P.cream) + sparkle(226, 62, 2.8, P.cream),
  },
};
