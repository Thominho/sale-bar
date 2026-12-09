import { c, el, path, stroke, g, at, swing } from './_shapes.js';

const P = {
  sea: '#4FB3D9', land: '#8BC34A', landS: '#74AD38', shade: '#0B3550',
  leaf: '#8BC34A', leafS: '#64A033', stem: '#5E9A2E',
  soil: '#8A5632', soilS: '#6A3F22', soilD: '#55321B',
  can: '#F2B33D', canS: '#D18F1F', canD: '#A86E12',
  drop: '#8FD6F2', vine: '#5E8F3A', white: '#FFFFFF', ground: '#1C6A4E',
};

const n = (v) => Math.round(v * 10) / 10;

// Lístek od báze (bx, by) ke špičce (tx, ty), polovina šířky w; horní polovina světlejší
function leaf(bx, by, tx, ty, w, fill = P.leaf, shade = P.leafS) {
  const mx = (bx + tx) / 2, my = (by + ty) / 2;
  const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy);
  const nx = (-dy / L) * w * 2, ny = (dx / L) * w * 2;
  const half = (sx, sy) => `M${n(bx)} ${n(by)} Q${n(mx + sx)} ${n(my + sy)} ${n(tx)} ${n(ty)}Z`;
  const [up, down] = ny < 0 ? [half(nx, ny), half(-nx, -ny)] : [half(-nx, -ny), half(nx, ny)];
  return path(down, shade) + path(up, fill);
}

// Klíček: stonek z (0, 0) nahoru do výšky h, dva lístky velikosti s
function sprout(h, s = 1) {
  return (
    stroke(`M0 0 Q${n(-1.2 * s)} ${n(-h * 0.55)} 0 ${-h}`, P.stem, n(1.6 * s)) +
    leaf(0, -h, -9 * s, -h - 4.5 * s, 2.6 * s) +
    leaf(0, -h + 0.6 * s, 10 * s, -h - 6.5 * s, 3 * s)
  );
}

// Hrouda hlíny se středem spodku v (0, 0), poloměr r
const mound = (r) =>
  path(`M${-r} 0 Q${n(-r * 0.8)} ${n(-r * 0.55)} 0 ${n(-r * 0.55)} Q${n(r * 0.8)} ${n(-r * 0.55)} ${r} 0Z`, P.soil) +
  path(`M0 ${n(-r * 0.55)} Q${n(r * 0.8)} ${n(-r * 0.55)} ${r} 0 H0Z`, P.soilS) +
  c(-r * 0.35, -r * 0.2, r * 0.07, P.soilD) + c(r * 0.4, -r * 0.14, r * 0.06, P.soilD);

// Zeměkoule o poloměru 20 se středem (0, 0), na vršku klíček
export function globe(sproutH = 8) {
  return (
    (sproutH ? at(0, -19, 1, sprout(sproutH, 0.9)) : '') +
    c(0, 0, 20, P.sea) +
    // Evropa a Asie
    path('M-7 -11 Q-8 -14 -4 -15 Q-2 -19 2 -18 Q4 -15 6 -16.5 Q10 -17 13.5 -13 Q17.5 -9 17 -5 Q14 -6 12 -4 Q10 -6 7 -6 Q4 -8 1 -7 Q-3 -6 -5 -8 Q-8 -8 -7 -11Z', P.land) +
    // Afrika
    path('M-6 -4 Q-1 -6 4 -5 Q8 -5 9 -2 Q12 -1 11 2 Q8 4 7 8 Q5 13 3 15 Q1 14 0 10 Q-1 6 -3 4 Q-8 3 -8 0 Q-8 -3 -6 -4Z', P.land) +
    // Jižní Amerika
    path('M-18 -4 Q-14 -5 -12 -1 Q-11 3 -13 7 Q-14 11 -15.5 11.5 Q-18 8 -19.3 3 Q-19.4 -2 -18 -4Z', P.land) +
    el(-10, -13, 2.5, 1.5, P.land, -20) + el(11.5, 8.5, 1, 2.2, P.land, 20) + c(16.5, 3.5, 1.2, P.land) +
    // stín na pravé straně
    path('M0 -20 A20 20 0 0 1 0 20 A11 20 0 0 0 0 -20Z', P.shade, ' opacity=".22"') +
    el(-9, -9, 4, 2.2, P.white, -40, ' opacity=".4"')
  );
}

// Konev 38×27 stojí na y = 27, hubice doprava
export function can() {
  return (
    path('M24 23 L23 17.5 L34.5 6.5 L36.3 8.6Z', P.canS) +
    path('M33 4.6 L38.2 9.8 L36.6 11.5 L31.4 6.3Z', P.canD) +
    stroke('M17 10 Q17 2.5 10 2.5 Q3 2.5 1.6 9 Q0.6 15 4.6 19.5', P.canS, 2.6) +
    path('M5 10 H23 L24.6 27 H3.4Z', P.can) +
    path('M16 10 H23 L24.6 27 H16Z', P.canS) +
    el(14, 10, 9, 1.6, P.canD) +
    path('M4.4 13.5 H23.4 L23.6 15.4 H4.2Z', P.canD, ' opacity=".45"') +
    path('M3.6 24 H24.3 L24.4 25 H3.5Z', P.canD, ' opacity=".45"') +
    path('M7.2 17 H8.8 L8.6 22.5 H7Z', P.white, ' opacity=".45"')
  );
}

// Kapky z konve: start (0, 0), padají dolů o len; zpoždění d
function drops(len, d = 0) {
  const one = (x, begin) =>
    g('',
      path(`M${x} 0 Q${n(x + 2)} 3.2 ${x} 4.6 Q${n(x - 2)} 3.2 ${x} 0Z`, P.drop) +
      `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${len}" dur="1.1s" begin="${begin}s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;1;0" dur="1.1s" begin="${begin}s" repeatCount="indefinite"/>`,
    );
  return one(-2.2, d) + one(2.2, d + 0.55) + one(0, d + 0.3);
}

// Konev nakloněná ke klíčku, kape z ní voda
function pouring(len) {
  return g('rotate(28 24 27)', can()) + at(43.5, 20, 1, drops(len));
}

// Visící úponek s lístky, začíná v (0, 0), délka len
function vine(len, dir = 1, sw = 0) {
  const k = len / 40;
  const L = (v) => n(v * k);
  const body =
    stroke(`M0 0 Q${L(4 * dir)} ${L(10)} 0 ${L(20)} Q${L(-4 * dir)} ${L(30)} ${L(1 * dir)} ${L(40)}`, P.vine, 1.5) +
    leaf(L(1.8 * dir), L(7), L(10 * dir), L(10), 2.8) +
    leaf(L(0.5 * dir), L(15), L(-8 * dir), L(18.5), 2.8) +
    leaf(L(-1.5 * dir), L(26), L(6.5 * dir), L(30), 2.8) +
    leaf(L(-0.8 * dir), L(33), L(-8 * dir), L(37.5), 2.7) +
    leaf(L(1 * dir), L(40), L(2.5 * dir), L(47.5), 2.5);
  return sw ? g('', body + swing(0, 0, sw, 4.8)) : body;
}

export default {
  icon: { w: 48, h: 48, svg: at(24, 29, 0.9, globe(6)) },
  left: {
    w: 104, h: 56,
    svg:
      at(0, 25, 1, pouring(20)) +
      at(50, 56, 1, mound(10) + at(0, -4, 1, sprout(9, 0.8))) +
      at(84, 37.5, 0.9, globe()),
  },
  right: {
    w: 66, h: 56,
    svg: at(14, 0, 1, vine(42, 1, 3)) + at(36, 0, 1, vine(26, -1)) + at(54, 0, 1, vine(36, 1, 2)),
  },
  card: {
    w: 320, h: 128,
    svg:
      path('M0 114 Q80 104 160 110 T320 106 V128 H0Z', P.ground) +
      at(20, 0, 1.2, vine(40, 1)) + at(40, 0, 1.1, vine(22, -1)) +
      at(290, 0, 1.2, vine(34, -1, 3)) + at(306, 0, 1, vine(18, 1)) +
      at(62, 60, 1.35, pouring(26)) +
      at(122, 112, 1.3, mound(12) + at(0, -5, 1, sprout(10))) +
      at(186, 74, 1.85, globe()) +
      at(244, 110, 1.1, mound(12) + at(0, -5, 1, sprout(12))) +
      at(270, 108, 0.9, mound(10) + at(0, -4, 1, sprout(6, 0.8))),
  },
};
