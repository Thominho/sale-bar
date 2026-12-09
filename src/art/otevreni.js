import { c, el, rect, poly, path, stroke, g, at, swing } from './_shapes.js';

const P = {
  wall: '#2A5F8F', wallS: '#204C74', roof: '#12324F', red: '#D62839', redS: '#AE1F2E', white: '#FFFFFF', whiteS: '#DCE6F0',
  glass: '#BFE3F5', glassS: '#9FCDE6', light: '#FFE6A6', lightS: '#F2C14E', yellow: '#F2C14E', yellowS: '#D9A52E',
  navy: '#12324F', navyS: '#0B2238', steel: '#BFCCD8', steelS: '#8A9DB0', string: '#45627E', leaf: '#3FA66B', leafS: '#2E8556', pot: '#C9773E',
};

const n = (v) => Math.round(v * 10) / 10;

// Markýza: x, y, šířka, počet pruhů, výška
function awning(x, y, w, k, h) {
  const sw = w / k;
  let s = '';
  for (let i = 0; i < k; i++) {
    const col = i % 2 ? P.white : P.red;
    s += rect(x + i * sw, y, sw + 0.05, h, col) + c(x + i * sw + sw / 2, y + h, sw / 2, col);
  }
  return s + rect(x, y, w, 1.4, P.redS);
}

// Prodejna 52×46, stojí na y = 46; otevřené dveře vpravo
export function shop() {
  return (
    rect(3, 10, 46, 36, P.wall) + rect(29, 10, 20, 36, P.wallS) +
    rect(1, 7, 50, 3.4, P.roof) +
    rect(12, 0.6, 28, 7, P.yellow, 1.2) + rect(26, 0.6, 14, 7, P.yellowS, 1.2) + rect(26, 0.6, 2, 7, P.yellowS) +
    c(16, 4.1, 0.9, P.white) + c(20, 4.1, 0.9, P.white) + c(24, 4.1, 0.9, P.white) + c(28, 4.1, 0.9, P.white) + c(32, 4.1, 0.9, P.white) + c(36, 4.1, 0.9, P.white) +
    rect(3, 19.6, 46, 2.4, P.navyS, 0, ' opacity=".35"') +
    awning(1, 10.4, 50, 9, 7) +
    // výloha
    rect(6.5, 24, 18, 15, P.white, 0.8) + rect(8, 25.5, 15, 12, P.glass) + rect(15.5, 25.5, 7.5, 12, P.glassS) +
    poly('9.6,37.5 15,25.5 17.6,25.5 12.2,37.5', P.white, ' opacity=".5"') +
    rect(5.5, 38.6, 20, 1.8, P.whiteS) +
    // otevřené dveře
    rect(29, 23.4, 15, 22.6, P.white, 0.6) + rect(30.4, 24.8, 12.2, 21.2, P.light) + rect(30.4, 39, 12.2, 7, P.lightS) +
    poly('42.6,24.8 48.6,22.4 48.6,47.4 42.6,46', P.red) + poly('44,27.6 47.4,26.4 47.4,33.4 44,34.2', P.glass, ' opacity=".9"') +
    c(44, 36.6, 0.7, P.yellow) +
    rect(27.4, 45, 18, 1.4, P.navyS, 0.4, ' opacity=".45"')
  );
}

// Balónek: střed (x, y), poloměr r, provázek len
function balloon(x, y, r, color, shade, len) {
  const ry = r * 1.2;
  const k = y + ry;
  return (
    stroke(`M${x} ${n(k + 1.6)} q-3 ${n(len / 3)} 0 ${n((2 * len) / 3)} t0 ${n(len / 3)}`, P.string, 0.8, ' opacity=".55"') +
    el(x, y, r, ry, shade) + el(x - 0.8, y - 0.8, r - 0.9, ry - 1, color) +
    poly(`${n(x - 1.7)},${n(k + 1.9)} ${n(x + 1.7)},${n(k + 1.9)} ${x},${n(k - 0.4)}`, shade) +
    el(x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.36, P.white, -30, ' opacity=".55"')
  );
}
const balloons = (list) =>
  list.map(([x, y, r, col, sh, len, sw, d]) => g('', balloon(x, y, r, col, sh, len) + (sw ? swing(x, n(y + r * 1.2 + len), sw, d || 4.6) : ''))).join('');

// Mašle se středem uzlu (cx, cy), velikost s
function bow(cx, cy, s = 1) {
  return at(cx, cy, s,
    poly('-1.2,1 -5.6,9.6 -3.8,8.8 -2.8,11 1,1.6', P.red) +
    poly('1.2,1 5.6,9.6 3.8,8.8 2.8,11 -1,1.6', P.redS) +
    path('M0 0 C-2 -5.6 -9 -7.6 -9 -3 C-9 0.6 -3.8 1.2 0 0Z', P.red) +
    path('M0 0 C2 -5.6 9 -7.6 9 -3 C9 0.6 3.8 1.2 0 0Z', P.redS) +
    path('M-1.4 -0.6 C-3 -3.4 -6.6 -4.8 -6.6 -2.8 C-6.6 -1.2 -3.8 -0.6 -1.4 -0.6Z', P.redS) +
    el(-5.2, -4.6, 1.6, 0.7, P.white, -24, ' opacity=".4"') +
    rect(-2.2, -2.2, 4.4, 4.2, P.red, 1.4) + rect(0, -2.2, 2.2, 4.2, P.redS, 1.1));
}

// Páska napnutá od x1 do x2 ve výšce y (lehce prověšená)
const ribbon = (x1, x2, y, w = 2.6, sag = 1.6) => {
  const m = (x1 + x2) / 2;
  return path(`M${x1} ${y} Q${n(m)} ${n(y + sag * 2)} ${x2} ${y} V${n(y + w)} Q${n(m)} ${n(y + sag * 2 + w)} ${x1} ${n(y + w)}Z`, P.red);
};

// Nůžky 28×16 mířící doleva (ostří vlevo), střed čepu v (15, 8)
export function scissors() {
  const ring = (cx, cy, col) => path(`M${n(cx - 3.6)} ${cy} a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0Z M${n(cx - 1.9)} ${cy} a1.9 1.9 0 1 1 3.8 0 a1.9 1.9 0 1 1 -3.8 0Z`, col, ' fill-rule="evenodd"');
  return (
    path('M17 10.2 Q8.4 12.8 0.4 13.8 Q7 10.2 14 6.6Z', P.steelS) +
    path('M17 5.8 Q8.4 3.2 0.4 2.2 Q7 5.8 14 9.4Z', P.steel) +
    stroke('M13 5.6 Q7.6 4 3.4 3.2', P.white, 0.7, ' opacity=".7"') +
    stroke('M15 8 L21.6 4.4', P.red, 2.4) + stroke('M15 8 L21.6 11.6', P.redS, 2.4) +
    ring(23.6, 3.8, P.red) + ring(23.6, 12.2, P.redS) +
    c(15, 8, 1.3, P.navy)
  );
}

// Visací cedulka na mašli: x středu, délka šňůrek, šířka
function sign(x, len, w = 30, sw = 0) {
  const h = w * 0.56;
  const top = len;
  const content =
    stroke(`M${x} 6 L${n(x - w / 2 + 3)} ${n(top + 1)} M${x} 6 L${n(x + w / 2 - 3)} ${n(top + 1)}`, P.navy, 0.9, ' opacity=".7"') +
    rect(x - w / 2, top, w, h, P.red, 2.4) + rect(x, top, w / 2, h, P.redS, 2.4) + rect(x, top, 2.4, h, P.redS) +
    rect(x - w / 2 + 2.6, top + 2.6, w - 5.2, h - 5.2, P.white, 1.4) + rect(x, top + 2.6, w / 2 - 2.6, h - 5.2, P.whiteS, 1.4) + rect(x, top + 2.6, 1.4, h - 5.2, P.whiteS) +
    rect(x - w * 0.3, top + h * 0.36, w * 0.6, h * 0.12, P.navy, h * 0.06, ' opacity=".8"') +
    rect(x - w * 0.2, top + h * 0.6, w * 0.4, h * 0.1, P.navy, h * 0.05, ' opacity=".45"') +
    bow(x, 6, 0.62);
  return sw ? g('', content + swing(x, 0, sw, 4.6)) : content;
}

// Girlanda s praporky po kvadratické křivce
function bunting(x1, y1, cx, cy, x2, y2, k, size = 7) {
  const cols = [P.red, P.yellow, P.navy, P.white];
  let s = stroke(`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, P.string, 1, ' opacity=".6"');
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const py = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    const dx = 2 * (1 - t) * (cx - x1) + 2 * t * (x2 - cx);
    const dy = 2 * (1 - t) * (cy - y1) + 2 * t * (y2 - cy);
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    const hw = size * 0.55;
    s += g(`rotate(${n(a)} ${n(px)} ${n(py)})`, poly(`${n(px - hw)},${n(py)} ${n(px + hw)},${n(py)} ${n(px)},${n(py + size)}`, cols[i % cols.length]));
  }
  return s;
}

export default {
  icon: {
    w: 48, h: 48,
    svg: at(0.6, 1, 0.9, shop()) + ribbon(0, 48, 34.6, 3, 0.6) + bow(24, 35.6, 0.8),
  },
  left: {
    w: 104, h: 56,
    svg:
      balloons([[9, 11, 6, P.red, P.redS, 31, 3], [19, 8, 5.4, P.yellow, P.yellowS, 34, 3, 5.2]]) +
      at(22, 10, 1, shop()) +
      ribbon(2, 80, 40, 2.4, 1) + bow(47.4, 41, 0.62) +
      at(74, 33.4, 1, scissors()),
  },
  right: {
    w: 56, h: 56,
    svg: sign(26, 18, 32, 3),
  },
  card: {
    w: 320, h: 128,
    svg:
      bunting(-4, 6, 160, 30, 324, 6, 15, 9) +
      rect(0, 118, 320, 10, P.navy, 0, ' opacity=".08"') +
      balloons([[42, 38, 12, P.red, P.redS, 66, 2.5], [66, 30, 11, P.yellow, P.yellowS, 76], [56, 58, 9, P.navy, P.navyS, 50]]) +
      at(108, 32, 1.9, shop()) +
      balloons([[258, 44, 11, P.yellow, P.yellowS, 62, 2.5, 4.8], [280, 36, 10, P.red, P.redS, 72]]) +
      ribbon(0, 320, 98, 4.4, 2) + bow(160, 100.4, 1.15) +
      at(212, 90, 1.6, scissors()),
  },
};
