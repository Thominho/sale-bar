// Pomocné tvary pro kreslení motivů. Vrací řetězce SVG.
// Konvence: 1 jednotka = 1 CSS px v liště (lišta je vysoká 56 px).

const n = (v) => Math.round(v * 10) / 10;

export const c = (cx, cy, r, fill, extra = '') =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${extra}/>`;

export const el = (cx, cy, rx, ry, fill, rot = 0, extra = '') =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${
    rot ? ` transform="rotate(${rot} ${n(cx)} ${n(cy)})"` : ''
  }${extra}/>`;

export const rect = (x, y, w, h, fill, rx = 0, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} fill="${fill}"${extra}/>`;

export const poly = (points, fill, extra = '') => `<polygon points="${points}" fill="${fill}"${extra}/>`;

export const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;

export const line = (x1, y1, x2, y2, stroke, w = 1, extra = '') =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;

export const stroke = (d, color, w = 1, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

export const g = (transform, content, extra = '') => `<g transform="${transform}"${extra}>${content}</g>`;

// Posun a zvětšení skupiny: at(x, y, s, obsah)
export const at = (x, y, s, content) => g(`translate(${n(x)} ${n(y)})${s !== 1 ? ` scale(${s})` : ''}`, content);

// Hvězda s n cípy
export function star(cx, cy, R, r, fill, points = 5, rot = -90, extra = '') {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = ((rot + (i * 180) / points) * Math.PI) / 180;
    const rr = i % 2 ? r : R;
    pts.push(`${n(cx + rr * Math.cos(rad))},${n(cy + rr * Math.sin(rad))}`);
  }
  return poly(pts.join(' '), fill, extra);
}

// Srdce se středem (cx, cy) a šířkou s
export function heart(cx, cy, s, fill, extra = '') {
  const k = s / 20;
  const p = (x, y) => `${n(cx + x * k)},${n(cy + y * k)}`;
  return path(
    `M${p(0, 8)} C${p(-2, 6)} ${p(-10, 1)} ${p(-10, -4)} C${p(-10, -9)} ${p(-4, -11)} ${p(0, -6)} C${p(4, -11)} ${p(10, -9)} ${p(10, -4)} C${p(10, 1)} ${p(2, 6)} ${p(0, 8)}Z`,
    fill,
    extra,
  );
}

// Jemné houpání zavěšeného předmětu kolem bodu (cx, cy). Vkládá se dovnitř <g>.
export const swing = (cx, cy, deg = 4, dur = 4, begin = 0) =>
  `<animateTransform attributeName="transform" type="rotate" values="${-deg} ${cx} ${cy};${deg} ${cx} ${cy};${-deg} ${cx} ${cy}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;

// Mihotání plamene (skupina musí mít počátek ve spodku plamene)
export const flicker = (dur = 1.3, begin = 0) =>
  `<animateTransform attributeName="transform" type="scale" values="1 1;.9 1.12;1.05 .94;1 1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" additive="sum"/>`;

// Otáčení kolem bodu
export const spin = (cx, cy, dur = 6) =>
  `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
