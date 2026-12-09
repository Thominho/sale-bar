import { at } from './_shapes.js';

// Pixel art: každý znak = čtverec 2×2 px. Tečka = průhledné.
const PAL = { X: '#031A80', D: '#031A80', W: '#FFFFFF', C: '#2BF0FF', L: '#B9C6FF' };

function sprite(rows, px = 2, inner = '') {
  let s = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (!PAL[ch]) { x++; continue; }
      let w = 1;
      while (row[x + w] === ch) w++;
      s += `<rect x="${x * px}" y="${y * px}" width="${w * px}" height="${px}" fill="${PAL[ch]}"/>`;
      x += w;
    }
  });
  return `<g shape-rendering="crispEdges">${inner}${s}</g>`;
}

const blink = (dur = 1.6, begin = 0) =>
  `<animate attributeName="opacity" values="1;0;1" keyTimes="0;.5;1" calcMode="discrete" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;

// Kurzor 12×18 polí (24×36 px)
const CURSOR = [
  'X...........',
  'XX..........',
  'XWX.........',
  'XWWX........',
  'XWWWX.......',
  'XWWWWX......',
  'XWWWWWX.....',
  'XWWWWWWX....',
  'XWWWWWWWX...',
  'XWWWWWWWWX..',
  'XWWWWWWWWWX.',
  'XWWWWWWXXXXX',
  'XWWWXWWX....',
  'XWWX.XWWX...',
  'XWX..XWWX...',
  'XX....XWWX..',
  'X.....XWWX..',
  '.......XX...',
];

// Malý kurzor 8×12 polí (16×24 px)
const CURSOR_S = [
  'X.......',
  'XX......',
  'XWX.....',
  'XWWX....',
  'XWWWX...',
  'XWWWWX..',
  'XWWWWWX.',
  'XWWWWXXX',
  'XWXWWX..',
  'XX.XWWX.',
  '....XWX.',
  '.....X..',
];

// Notebook 26×14 polí (52×28 px): na displeji % a tlačítko
const LAPTOP = [
  '..DDDDDDDDDDDDDDDDDDDDDD..',
  '..DCCCCCCCCCCCCCCCCCCCCD..',
  '..DCCCCCCCCCCCCCCCCCCCCD..',
  '..DCDDCCCDCCCWWWWWWWWCCD..',
  '..DCDDCCDCCCCCCCCCCCCCCD..',
  '..DCCCCDCCCCCWWWWWCCCCCD..',
  '..DCCCDCCCCCCCCCCCCCCCCD..',
  '..DCCDCCCDDCCDDDDDDDCCCD..',
  '..DCDCCCCDDCCDDDDDDDCCCD..',
  '..DCCCCCCCCCCCCCCCCCCCCD..',
  '..DCCCCCCCCCCCCCCCCCCCCD..',
  '..DDDDDDDDDDDDDDDDDDDDDD..',
  'WWWWWWWWWWWLLLLWWWWWWWWWWW',
  '.LLLLLLLLLLLLLLLLLLLLLLLL.',
];

// Nákupní košík 14×11 polí (28×22 px)
const CART = [
  'WW............',
  '.W............',
  '.WWWWWWWWWWWWW',
  '.WCWCWCWCWCWCW',
  '..WCWCWCWCWCW.',
  '..WWWWWWWWWWW.',
  '...W..........',
  '...WWWWWWWWWW.',
  '..............',
  '...WW.....WW..',
  '...WW.....WW..',
];

// Velké % 9×8 polí
const PCT = [
  '.W.....W.',
  'W.W...W..',
  '.W...W...',
  '....W....',
  '...W.....',
  '..W...W..',
  '.W...W.W.',
  'W.....W..',
];
const pct = () => sprite(PCT);

// Jiskra 3×3 pole
const SPARK = ['.C.', 'CCC', '.C.'];

const spark = (x, y, anim = false, begin = 0) => at(x, y, 1, sprite(SPARK, 2, anim ? blink(1.6, begin) : ''));

export default {
  icon: { w: 48, h: 48, svg: at(12, 6, 1, sprite(CURSOR)) },
  left: {
    w: 90, h: 56,
    svg: at(4, 28, 1, sprite(LAPTOP)) + at(48, 22, 1, sprite(CURSOR_S)) + at(66, 24, 1, pct()) + spark(72, 8, true),
  },
  right: {
    w: 48, h: 56,
    svg: at(8, 34, 1, sprite(CART)) + spark(34, 12) + spark(14, 18, true, 0.8),
  },
  card: {
    w: 320, h: 128,
    svg:
      at(26, 72, 2, sprite(LAPTOP)) +
      at(62, 82, 1, sprite(CURSOR)) +
      at(176, 84, 2, sprite(CART)) +
      at(232, 44, 2, pct()) +
      spark(40, 30, true) + spark(150, 22) + spark(206, 34, true, 0.8) + spark(270, 96) + spark(126, 56),
  },
};
