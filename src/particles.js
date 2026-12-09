// Částice na pozadí (sníh, srdíčka, listí…). Čisté SVG + SMIL, takže fungují i ve statickém HTML.
// Náhoda je pevně nasemínkovaná podle akce, aby se lišta při každém načtení nelišila.

function rng(seed) {
  let a = 0;
  for (const ch of seed) a = (Math.imul(a ^ ch.charCodeAt(0), 2654435761) >>> 0);
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (v) => Math.round(v * 10) / 10;

function fall(x, h, dur, begin, drift, shape, rotate = 0) {
  const rot = rotate
    ? `<animateTransform attributeName="transform" type="rotate" from="0" to="${rotate}" dur="${f(dur / 1.7)}s" begin="${begin}s" repeatCount="indefinite" additive="sum"/>`
    : '';
  return `<g transform="translate(${f(x)} 0)"><g><animateTransform attributeName="transform" type="translate" values="0 -8;${f(drift)} ${h + 8}" dur="${f(dur)}s" begin="${begin}s" repeatCount="indefinite"/>${
    rot ? `<g>${rot}${shape}</g>` : shape
  }</g></g>`;
}

function rise(x, h, dur, begin, drift, shape) {
  return `<g transform="translate(${f(x)} 0)"><g opacity="0"><animateTransform attributeName="transform" type="translate" values="0 ${h + 6};${f(drift)} ${f(h * 0.15)}" dur="${f(dur)}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.7;1" dur="${f(dur)}s" begin="${begin}s" repeatCount="indefinite"/>${shape}</g></g>`;
}

const SHAPES = {
  snow: (r, col) => `<circle r="${f(0.9 + r() * 1.5)}" fill="${col}" opacity="${f(0.45 + r() * 0.5)}"/>`,
  petals: (r, col) => `<ellipse rx="${f(2 + r())}" ry="${f(1.1 + r() * 0.4)}" fill="${col}" opacity=".85"/>`,
  leaves: (r, col) => {
    const s = 0.8 + r() * 0.5;
    return `<path d="M0 ${f(-4 * s)} Q${f(3 * s)} 0 0 ${f(4 * s)} Q${f(-3 * s)} 0 0 ${f(-4 * s)}Z" fill="${col}"/>`;
  },
  confetti: (r, col) => `<rect x="-1.2" y="-2.2" width="2.4" height="4.4" rx=".4" fill="${col}"/>`,
  hearts: (r, col) => {
    const k = 0.18 + r() * 0.12;
    return `<path transform="scale(${f(k * 10) / 10})" d="M0 8C-2 6-10 1-10-4-10-9-4-11 0-6 4-11 10-9 10-4 10 1 2 6 0 8Z" fill="${col}" opacity=".8"/>`;
  },
  sparks: (r, col) => `<circle r="${f(0.7 + r() * 1.1)}" fill="${col}"/>`,
};

export function particles(type, colors = ['#fff'], { w = 1200, h = 56, seed = 'x', cls = '' } = {}) {
  if (!type) return '';
  const r = rng(seed + type + w);
  const area = (w * h) / (1200 * 56);
  const col = () => colors[Math.floor(r() * colors.length)];
  const out = [];

  if (['snow', 'petals', 'leaves', 'confetti'].includes(type)) {
    const count = Math.round({ snow: 34, petals: 16, leaves: 14, confetti: 22 }[type] * Math.sqrt(area));
    const speed = { snow: 1, petals: 0.8, leaves: 0.75, confetti: 0.9 }[type];
    for (let i = 0; i < count; i++) {
      const dur = ((h + 16) / (10 + r() * 10)) / speed + 2;
      const rotate = type === 'snow' ? 0 : (r() > 0.5 ? 360 : -360);
      out.push(fall(r() * w, h, dur, -f(r() * dur), (r() - 0.5) * 30, SHAPES[type](r, col()), rotate));
    }
  } else if (type === 'hearts' || type === 'sparks') {
    const count = Math.round((type === 'hearts' ? 14 : 20) * Math.sqrt(area));
    for (let i = 0; i < count; i++) {
      const dur = 4 + r() * 4;
      out.push(rise(r() * w, h, dur, -f(r() * dur), (r() - 0.5) * 24, SHAPES[type](r, col())));
    }
  } else if (type === 'stars') {
    const count = Math.round(26 * Math.sqrt(area));
    for (let i = 0; i < count; i++) {
      const s = 0.6 + r() * 1.4;
      const dur = f(2 + r() * 3);
      out.push(
        `<path transform="translate(${f(r() * w)} ${f(r() * h)}) scale(${f(s)})" d="M0-2.4 .5-.5 2.4 0 .5.5 0 2.4-.5.5-2.4 0-.5-.5Z" fill="${col()}" opacity=".2"><animate attributeName="opacity" values=".15;.9;.15" dur="${dur}s" begin="${-f(r() * dur)}s" repeatCount="indefinite"/></path>`,
      );
    }
  } else if (type === 'pixels') {
    const count = Math.round(28 * Math.sqrt(area));
    for (let i = 0; i < count; i++) {
      const dur = f(1.5 + r() * 3);
      out.push(
        `<rect x="${Math.round((r() * w) / 4) * 4}" y="${Math.round((r() * h) / 4) * 4}" width="3" height="3" fill="${col()}" opacity="0"><animate attributeName="opacity" values="0;.8;0;0" keyTimes="0;.2;.4;1" calcMode="discrete" dur="${dur}s" begin="${-f(r() * dur)}s" repeatCount="indefinite"/></rect>`,
      );
    }
  } else if (type === 'fireworks') {
    const count = Math.max(3, Math.round(7 * Math.sqrt(area)));
    for (let i = 0; i < count; i++) {
      const c = col();
      const size = 0.7 + r() * 0.6;
      const dur = f(2.2 + r() * 1.6);
      const begin = -f(r() * dur);
      const rays = Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2;
        return `<line x1="${f(Math.cos(a) * 4)}" y1="${f(Math.sin(a) * 4)}" x2="${f(Math.cos(a) * 11)}" y2="${f(Math.sin(a) * 11)}"/>`;
      }).join('');
      out.push(
        `<g transform="translate(${f(r() * w)} ${f(8 + r() * (h - 16))}) scale(${f(size)})"><g stroke="${c}" stroke-width="1.4" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="scale" values=".2;1;1.15" keyTimes="0;.35;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.15;.6;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${rays}</g></g>`,
      );
    }
  }

  return `<svg class="pointer-events-none absolute inset-0 -z-10 size-full motion-reduce:hidden ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${out.join('')}</svg>`;
}
