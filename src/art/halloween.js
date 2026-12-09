import { c, el, poly, path, stroke, line, g, at, swing } from './_shapes.js';

const P = {
  pumpkin: '#FF7A1A', pumpkinS: '#E05A00', rib: '#C94E00', stem: '#6E8B2E', glow: '#FFD166',
  ghost: '#F7EEDD', ghostS: '#D9CFC0', eye: '#1E1430',
  moon: '#F7EEDD', moonS: '#E2D3B6', bat: '#120B1E',
  web: '#BBA9C9', spider: '#7A5CB0', spiderL: '#BBA9C9', hill: '#140D21',
};

const glowAnim = '<animate attributeName="opacity" values="1;.72;1;.86;1" dur="2.6s" repeatCount="indefinite"/>';

// Dýně s vyřezaným obličejem 40×32
export function pumpkin(lit = true) {
  return (
    el(12, 19.5, 10.5, 12, P.pumpkin) +
    el(28, 19.5, 10.5, 12, P.pumpkinS) +
    el(20, 19.5, 9.5, 12.5, P.pumpkin) +
    path('M20 7 Q30 8 29.5 19.5 Q29 31 20 32Z', P.pumpkinS, ' opacity=".55"') +
    stroke('M20 8 Q15 19.5 20 31.5', P.rib, 0.9, ' opacity=".7"') +
    path('M18.5 8 Q18 3 21.5 0.6 L23.4 2.2 Q21 4.4 21.6 8Z', P.stem) +
    g('',
      poly('10.5,16 16,16 13.2,11.4', P.glow) + poly('24,16 29.5,16 26.8,11.4', P.glow) +
      poly('18.4,20 21.6,20 20,17.2', P.glow) +
      path('M9 21.5 Q20 31 31 21.5 L28.2 23 L26.6 25.2 L24.2 23.6 L22.2 26.2 L20 24.2 L17.8 26.2 L15.8 23.6 L13.4 25.2 L11.8 23Z', P.glow) +
      (lit ? glowAnim : ''))
  );
}

// Duch 24×30
export function ghost() {
  return (
    path('M2 30 V12 Q2 1 12 1 Q22 1 22 12 V30 L18.5 27 L15 30 L12 27 L8.5 30 L5 27Z', P.ghost) +
    path('M12 1 Q22 1 22 12 V30 L18.5 27 L15 30 L12 27Z', P.ghostS) +
    el(8.5, 11.5, 1.8, 2.6, P.eye) + el(15.5, 11.5, 1.8, 2.6, P.eye) + el(12, 18.5, 1.9, 2.5, P.eye)
  );
}
const bob = '<animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0" dur="3.2s" repeatCount="indefinite" additive="sum"/>';

// Netopýr se středem v (0, 0), šířka 26
const bat = (fill = P.bat) =>
  path('M0 -1 L-1.6 -4 L-2.2 -1.2 Q-6 -5 -12 -5 Q-10.5 -2.5 -13 0.5 Q-9.5 0 -8.5 3 Q-6 1 -4 3.5 Q-2.5 1.8 0 3 Q2.5 1.8 4 3.5 Q6 1 8.5 3 Q9.5 0 13 0.5 Q10.5 -2.5 12 -5 Q6 -5 2.2 -1.2 L1.6 -4Z', fill);

// Měsíc s netopýrem
function moon(cx, cy, r) {
  return (
    c(cx, cy, r, P.moon) +
    c(cx + r * 0.35, cy - r * 0.2, r * 0.16, P.moonS) + c(cx - r * 0.3, cy + r * 0.35, r * 0.12, P.moonS) + c(cx + r * 0.1, cy + r * 0.5, r * 0.08, P.moonS) +
    g(`translate(${cx - r * 0.15} ${cy - r * 0.05}) scale(${r / 16})`, bat())
  );
}

// Pavučina: střed (cx, cy), poloměr R, úhly od a0 do a1 (stupně, 0 = doprava, 90 = dolů)
function web(cx, cy, R, a0, a1, spokes = 5) {
  const pts = (rr) => {
    const out = [];
    for (let i = 0; i < spokes; i++) {
      const a = ((a0 + ((a1 - a0) * i) / (spokes - 1)) * Math.PI) / 180;
      out.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    return out;
  };
  let d = '';
  pts(R).forEach(([x, y]) => (d += `M${cx} ${cy} L${x.toFixed(1)} ${y.toFixed(1)}`));
  [0.3, 0.55, 0.8, 1].forEach((k) => {
    const p = pts(R * k);
    d += `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 1; i < p.length; i++) {
      const mx = (p[i - 1][0] + p[i][0]) / 2;
      const my = (p[i - 1][1] + p[i][1]) / 2;
      const sx = cx + (mx - cx) * 0.9;
      const sy = cy + (my - cy) * 0.9;
      d += ` Q${sx.toFixed(1)} ${sy.toFixed(1)} ${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)}`;
    }
  });
  return stroke(d, P.web, 0.8, ' opacity=".55"');
}

// Pavouk visící na vlákně z bodu (x, 0)
function spider(x, len, sw = 0) {
  const y = len + 4;
  const legs =
    `M${x - 2} ${y - 1} Q${x - 6} ${y - 5} ${x - 8} ${y - 1} M${x - 2} ${y} Q${x - 7} ${y - 1} ${x - 8.5} ${y + 3} M${x - 2} ${y + 1} Q${x - 6} ${y + 3} ${x - 7} ${y + 7} M${x - 1.5} ${y + 2} Q${x - 4} ${y + 6} ${x - 4.5} ${y + 9}` +
    `M${x + 2} ${y - 1} Q${x + 6} ${y - 5} ${x + 8} ${y - 1} M${x + 2} ${y} Q${x + 7} ${y - 1} ${x + 8.5} ${y + 3} M${x + 2} ${y + 1} Q${x + 6} ${y + 3} ${x + 7} ${y + 7} M${x + 1.5} ${y + 2} Q${x + 4} ${y + 6} ${x + 4.5} ${y + 9}`;
  const content =
    line(x, 0, x, len, P.web, 0.8, ' opacity=".7"') +
    stroke(legs, P.spiderL, 1) +
    c(x, y + 1.5, 3.8, P.spider) + c(x, len + 0.6, 2.4, P.spider) +
    c(x - 0.9, len + 0.2, 0.6, P.glow) + c(x + 0.9, len + 0.2, 0.6, P.glow);
  return sw ? g('', content + swing(x, 0, sw, 4)) : content;
}

export default {
  icon: { w: 48, h: 48, svg: at(3, 7, 1.05, pumpkin(false)) },
  left: {
    w: 100, h: 56,
    svg:
      at(4, 24, 1, pumpkin()) +
      at(44, 38.5, 0.55, pumpkin(false)) +
      g('', at(68, 10, 1, ghost()) + bob),
  },
  right: { w: 64, h: 56, svg: web(34, 0, 24, 20, 160, 5) + spider(34, 28, 4) },
  card: {
    w: 320, h: 128,
    svg:
      web(0, 0, 38, 0, 90, 5) +
      spider(24, 52) +
      moon(70, 40, 22) +
      path('M0 116 Q90 104 180 113 T320 110 V128 H0Z', P.hill) +
      at(112, 64, 2, pumpkin()) +
      at(196, 96, 1, pumpkin(false)) +
      at(18, 104, 0.75, pumpkin(false)) +
      g('', at(238, 34, 1.5, ghost()) + bob),
  },
};
