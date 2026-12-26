import { t } from '../i18n/index.js';
// "Tarqatish" xaritasi: O‘zbekiston nuqtalar bilan, Urganchdan yo‘lga chiqqan kitoblar
const UZ = [
  [70.95, 42.25],
  [71.04, 42.28],
  [71.21, 42.21],
  [71.23, 42.16],
  [70.91, 42.04],
  [70.84, 42.02],
  [70.73, 41.91],
  [70.56, 41.83],
  [70.18, 41.57],
  [70.2, 41.51],
  [70.41, 41.45],
  [70.65, 41.46],
  [70.74, 41.4],
  [70.86, 41.23],
  [71.03, 41.19],
  [71.22, 41.14],
  [71.39, 41.12],
  [71.42, 41.34],
  [71.55, 41.31],
  [71.61, 41.37],
  [71.6, 41.5],
  [71.66, 41.54],
  [71.7, 41.52],
  [71.76, 41.43],
  [71.83, 41.36],
  [71.88, 41.19],
  [72.05, 41.16],
  [72.16, 41.17],
  [72.18, 41.07],
  [72.21, 41.01],
  [72.36, 41.04],
  [72.51, 40.98],
  [72.66, 40.87],
  [72.87, 40.84],
  [72.99, 40.86],
  [73.14, 40.81],
  [72.77, 40.65],
  [72.68, 40.56],
  [72.57, 40.52],
  [72.38, 40.57],
  [72.37, 40.52],
  [72.39, 40.43],
  [72.25, 40.42],
  [72.23, 40.45],
  [72.13, 40.44],
  [71.97, 40.29],
  [71.9, 40.24],
  [71.77, 40.19],
  [71.67, 40.18],
  [71.63, 40.22],
  [71.52, 40.21],
  [71.38, 40.28],
  [71.1, 40.27],
  [70.96, 40.24],
  [70.65, 40.2],
  [70.57, 40.27],
  [70.47, 40.35],
  [70.37, 40.38],
  [70.38, 40.44],
  [70.55, 40.56],
  [70.71, 40.67],
  [70.75, 40.72],
  [70.64, 40.78],
  [70.66, 40.82],
  [70.58, 40.91],
  [70.4, 41.03],
  [70.32, 40.92],
  [70.14, 40.82],
  [69.77, 40.68],
  [69.67, 40.66],
  [69.5, 40.77],
  [69.36, 40.77],
  [69.31, 40.64],
  [69.21, 40.57],
  [69.3, 40.3],
  [69.27, 40.2],
  [69.11, 40.21],
  [68.65, 40.18],
  [68.62, 40.15],
  [68.78, 40.13],
  [68.97, 40.12],
  [68.96, 40.07],
  [68.81, 40.05],
  [68.79, 40.01],
  [68.86, 39.93],
  [68.85, 39.89],
  [68.8, 39.91],
  [68.77, 39.88],
  [68.73, 39.84],
  [68.64, 39.84],
  [68.59, 39.64],
  [68.46, 39.54],
  [68.3, 39.54],
  [68.08, 39.56],
  [67.72, 39.62],
  [67.49, 39.52],
  [67.43, 39.47],
  [67.36, 39.22],
  [67.62, 39.15],
  [67.67, 39.11],
  [67.69, 38.99],
  [67.88, 38.98],
  [68.05, 38.98],
  [68.13, 38.93],
  [68.05, 38.67],
  [68.09, 38.47],
  [68.25, 38.3],
  [68.35, 38.21],
  [68.34, 38.12],
  [68.24, 37.96],
  [68.09, 37.84],
  [67.86, 37.57],
  [67.8, 37.24],
  [67.75, 37.2],
  [67.61, 37.22],
  [67.52, 37.27],
  [67.32, 37.21],
  [67.07, 37.34],
  [66.52, 37.35],
  [66.51, 37.6],
  [66.63, 37.93],
  [66.61, 37.99],
  [66.39, 38.05],
  [66.26, 38.12],
  [66.09, 38.2],
  [65.86, 38.27],
  [65.73, 38.23],
  [65.61, 38.24],
  [65.08, 38.54],
  [64.66, 38.74],
  [64.53, 38.82],
  [64.16, 38.95],
  [63.76, 39.16],
  [63.51, 39.38],
  [63.06, 39.63],
  [62.65, 39.86],
  [62.48, 39.98],
  [62.38, 40.33],
  [62.19, 40.54],
  [62.02, 40.89],
  [61.9, 41.09],
  [61.65, 41.24],
  [61.44, 41.27],
  [61.39, 41.25],
  [61.24, 41.19],
  [61.12, 41.21],
  [60.87, 41.25],
  [60.51, 41.22],
  [60.2, 41.35],
  [60.07, 41.43],
  [60.1, 41.54],
  [60.12, 41.65],
  [60.08, 41.76],
  [60.18, 41.78],
  [60.19, 41.83],
  [60.11, 41.91],
  [59.94, 41.97],
  [59.97, 42.02],
  [59.98, 42.13],
  [60.01, 42.19],
  [59.94, 42.24],
  [59.76, 42.3],
  [59.36, 42.32],
  [59.2, 42.48],
  [59.12, 42.52],
  [58.93, 42.54],
  [58.73, 42.68],
  [58.53, 42.68],
  [58.35, 42.67],
  [58.21, 42.67],
  [58.16, 42.6],
  [58.29, 42.53],
  [58.48, 42.34],
  [58.47, 42.3],
  [58.43, 42.29],
  [58.38, 42.31],
  [58.33, 42.4],
  [58.23, 42.45],
  [58.07, 42.49],
  [57.98, 42.46],
  [57.92, 42.33],
  [57.81, 42.19],
  [57.38, 42.16],
  [57.23, 42.08],
  [57.03, 41.91],
  [56.98, 41.67],
  [57.08, 41.39],
  [57.12, 41.35],
  [57.07, 41.31],
  [56.97, 41.27],
  [56.77, 41.29],
  [56.24, 41.31],
  [55.98, 41.55],
  [55.98, 42.01],
  [55.98, 42.47],
  [55.98, 42.93],
  [55.98, 43.39],
  [55.98, 43.85],
  [55.98, 44.31],
  [55.98, 44.77],
  [56.1, 45.02],
  [56.41, 45.09],
  [56.79, 45.18],
  [57.17, 45.27],
  [57.48, 45.34],
  [57.96, 45.44],
  [58.29, 45.51],
  [58.56, 45.56],
  [58.81, 45.44],
  [59.08, 45.31],
  [59.36, 45.18],
  [59.64, 45.05],
  [59.91, 44.92],
  [60.19, 44.78],
  [60.46, 44.65],
  [60.74, 44.52],
  [61.01, 44.39],
  [61.1, 44.25],
  [61.27, 44.08],
  [61.53, 43.88],
  [61.72, 43.71],
  [61.99, 43.49],
  [62.24, 43.51],
  [62.64, 43.56],
  [63.05, 43.61],
  [63.45, 43.61],
  [63.85, 43.59],
  [64.21, 43.57],
  [64.44, 43.55],
  [64.6, 43.61],
  [64.81, 43.69],
  [65, 43.65],
  [65.17, 43.49],
  [65.37, 43.37],
  [65.57, 43.2],
  [65.73, 42.97],
  [65.9, 42.91],
  [66.1, 42.99],
  [66.08, 42.77],
  [66.05, 42.47],
  [66.01, 42.19],
  [66.01, 42],
  [66.33, 42],
  [66.52, 41.89],
  [66.57, 41.61],
  [66.65, 41.35],
  [66.71, 41.18],
  [66.81, 41.14],
  [67.23, 41.16],
  [67.53, 41.18],
  [67.8, 41.16],
  [67.93, 41.2],
  [68.02, 41.1],
  [68.11, 41.03],
  [68.06, 40.86],
  [68.11, 40.75],
  [68.29, 40.66],
  [68.5, 40.61],
  [68.6, 40.66],
  [68.56, 40.77],
  [68.58, 40.88],
  [68.74, 41.04],
  [68.99, 41.2],
  [69.06, 41.37],
  [69.25, 41.46],
  [69.4, 41.54],
  [69.66, 41.67],
  [69.96, 41.75],
  [70.22, 41.95],
  [70.41, 42.08],
  [70.54, 42.04],
  [70.61, 42.06],
  [70.71, 42.17],
  [70.86, 42.21],
];
// xaritadagi shaharlar: nom, uzunlik, kenglik (tekshirib, o‘zingiznikiga almashtiring)
const C = [
  [t('Urganch'), 60.63, 41.55],
  [t('Nukus'), 59.6, 42.46],
  [t('Buxoro'), 64.43, 39.77],
  [t('Navoiy'), 65.38, 40.09],
  [t('Samarqand'), 66.96, 39.65],
  [t('Qarshi'), 65.79, 38.86],
  [t('Termiz'), 67.28, 37.22],
  [t('Jizzax'), 67.84, 40.12],
  [t('Toshkent'), 69.25, 41.31],
  [t('Namangan'), 71.67, 41],
  [t('Farg‘ona'), 71.78, 40.38],
];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const inside = (x, y) => {
  let r = false;
  for (let i = 0, j = UZ.length - 1; i < UZ.length; j = i++) {
    const [a, b] = UZ[i],
      [c, d] = UZ[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) r = !r;
  }
  return r;
};
export function mountMap(s, covers, onMode) {
  const cover = covers.map((u) => {
      const m = new Image();
      m.src = u;
      return m;
    }),
    c = s.querySelector('canvas'),
    g = c.getContext('2d'),
    ac = new AbortController(),
    { signal } = ac;
  let dead = false,
    W = 0,
    H = 0,
    dots = [],
    P = [],
    arcs = [],
    sm = false,
    mode = 0,
    mix = 0,
    vis = false,
    touched = false,
    mx = -999,
    my = -999,
    t0 = performance.now(),
    last = t0,
    sw = 0;
  const set = (m) => {
    mode = m;
    sw = 0;
    onMode(m);
  };
  function size() {
    W = s.clientWidth;
    H = s.clientHeight;
    if (!W) return;
    const d = Math.min(devicePixelRatio, 2);
    c.width = W * d;
    c.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    sm = W < 760;
    const kx = 0.75,
      w = (73.2 - 56) * kx,
      h = 45.6 - 37.1,
      k = sm ? ((W - 24) / w) * 1.12 : Math.min((W - 90) / w, (H - 90) / h),
      ox = sm ? W - 12 - w * k + W * 0.04 : W - 46 - w * k,
      oy = sm ? 96 : (H - h * k) / 2 - 6,
      pr = (a, b) => [ox + (a - 56) * kx * k, oy + (45.6 - b) * k],
      st = sm ? 8 : 11;
    P = C.map((q) => pr(q[1], q[2]));
    dots = [];
    for (let y = oy; y < oy + h * k; y += st)
      for (let x = ox + ((((y - oy) / st) % 2) * st) / 2; x < ox + w * k; x += st)
        if (inside(56 + (x - ox) / k / kx, 45.6 - (y - oy) / k))
          dots.push([x, y, Math.hypot(x - P[0][0], y - P[0][1])]);
    arcs = P.slice(1).map((p, i) => {
      const a = P[0],
        l = Math.hypot(p[0] - a[0], p[1] - a[1]);
      return { a, p, c: [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2 - l * 0.42 - 14], d: (i * 0.37) % 1, l };
    });
  }
  const ro = new ResizeObserver(size),
    io = new IntersectionObserver((e) => (vis = e[0].isIntersecting));
  ro.observe(s);
  io.observe(s);
  s.addEventListener(
    'pointermove',
    (e) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    },
    { signal },
  );
  s.addEventListener(
    'pointerleave',
    () => {
      mx = my = -999;
    },
    { signal },
  );
  const q = (o, t) => {
    const u = 1 - t;
    return [u * u * o.a[0] + 2 * u * t * o.c[0] + t * t * o.p[0], u * u * o.a[1] + 2 * u * t * o.c[1] + t * t * o.p[1]];
  };
  function draw(n) {
    if (dead) return;
    requestAnimationFrame(draw);
    const dt = Math.min(0.05, Math.max(0, (n - last) / 1000));
    last = n;
    if (!vis || !W) return;
    const t = calm ? 2.6 : (n - t0) / 1000;
    sw += dt;
    if (!touched && !calm && sw > 8) set(1 - mode);
    mix += (mode - mix) * Math.min(1, dt * 4);
    g.clearRect(0, 0, W, H);
    const B = [[], [], [], [], []];
    for (const o of dots) {
      const w = 0.5 + 0.5 * Math.sin(o[2] * 0.028 - t * 3.2),
        r = Math.max(0, 1 - Math.hypot(o[0] - mx, o[1] - my) / 120);
      B[Math.min(4, Math.floor((w ** 5 * (0.35 + mix * 0.65) + r) * 4.2))].push(o);
    }
    const col = ['#34438F', '#4258C4', '#4F68FF', '#93A4FF', '#D6FB5A'],
      R = sm ? 1.7 : 2.3;
    B.forEach((b, i) => {
      g.fillStyle = col[i];
      g.beginPath();
      for (const o of b) {
        const r = R + i * 0.32;
        g.moveTo(o[0] + r, o[1]);
        g.arc(o[0], o[1], r, 0, 6.283);
      }
      g.fill();
    });
    const off = 1 - mix;
    if (off > 0.02) {
      g.globalAlpha = off;
      arcs.forEach((o, i) => {
        const gr = g.createLinearGradient(...o.a, ...o.p);
        gr.addColorStop(0, '#D6FB5A');
        gr.addColorStop(1, '#6F86FF');
        g.strokeStyle = gr;
        g.lineWidth = sm ? 1.4 : 2;
        g.beginPath();
        g.moveTo(...o.a);
        g.quadraticCurveTo(...o.c, ...o.p);
        g.stroke();
      });
      arcs.forEach((o, i) => {
        const p = (t * 0.16 + o.d) % 1,
          e = p * p * (3 - 2 * p),
          z = q(o, e),
          im = cover[i % 8],
          w = (sm ? 20 : 34) * Math.min(1, p * 7, (1 - p) * 7);
        if (p > 0.9) {
          g.strokeStyle = '#D6FB5A';
          g.lineWidth = 2;
          g.globalAlpha = off * (1 - p) * 10;
          g.beginPath();
          g.arc(...o.p, (p - 0.9) * 260, 0, 6.283);
          g.stroke();
          g.globalAlpha = off;
        }
        if (im.complete && im.naturalWidth && w > 1) {
          const y = q(o, Math.min(1, e + 0.02));
          g.save();
          g.translate(...z);
          g.rotate(Math.max(-0.35, Math.min(0.35, Math.atan2(y[1] - z[1], Math.abs(y[0] - z[0]) + 0.01) * 0.4)));
          g.shadowColor = '#000a';
          g.shadowBlur = 14;
          g.drawImage(im, -w / 2, -w * 0.67, w, w * 1.34);
          g.restore();
        }
      });
      g.globalAlpha = 1;
    }
    if (mix > 0.02) {
      g.globalAlpha = mix;
      for (let i = 0; i < 4; i++) {
        const p = (t * 0.22 + i / 4) % 1;
        g.strokeStyle = `rgba(214,251,90,${(1 - p) * 0.75})`;
        g.lineWidth = 2.5 * (1 - p) + 0.5;
        g.beginPath();
        g.arc(...P[0], p * W * 0.62, 0, 6.283);
        g.stroke();
      }
      g.font = `600 ${sm ? 11 : 14}px Onest,sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      for (let i = 0; i < (sm ? 9 : 16); i++) {
        const p = (t * 0.11 + i * 0.618) % 1,
          a = i * 2.399 + 0.4,
          d = p * W * 0.66,
          x = P[0][0] + Math.cos(a) * d,
          y = P[0][1] + Math.sin(a) * d * 0.62,
          al = Math.min(1, p * 6, (1 - p) * 3);
        if (x < sm * 10 || y < 70) continue;
        const w = sm ? 38 : 52,
          h = sm ? 22 : 30;
        g.globalAlpha = mix * al;
        g.fillStyle = i % 3 ? '#2F4BFF' : '#D6FB5A';
        g.beginPath();
        g.roundRect(x - w / 2, y - h / 2, w, h, h / 2);
        g.fill();
        g.fillStyle = i % 3 ? '#fff' : '#0B0F20';
        g.fillText('PDF', x, y + 1);
      }
      g.globalAlpha = 1;
    }
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    P.forEach((p, i) => {
      const h = !i;
      g.fillStyle = h ? '#D6FB5A' : '#fff';
      g.beginPath();
      g.arc(...p, h ? (sm ? 6 : 9) : sm ? 3.2 : 5, 0, 6.283);
      g.fill();
      if (sm && ![0, 2, 4, 6, 8].includes(i)) return;
      g.font = `${h ? 650 : 550} ${h ? (sm ? 15 : 21) : sm ? 12 : 15}px Onest,sans-serif`;
      const L = C[i][0],
        w = g.measureText(L).width,
        right = p[0] + w + 16 > W - 8 || i === 8,
        x = right ? p[0] - w - 12 : p[0] + (h ? 15 : 11),
        y = p[1] + (i === 10 ? 14 : i === 9 ? -12 : 0);
      g.lineWidth = 5;
      g.lineJoin = 'round';
      g.strokeStyle = '#0B0F20';
      g.strokeText(L, x, y);
      g.fillText(L, x, y);
    });
  }
  requestAnimationFrame(draw);
  return {
    setMode(i) {
      touched = true;
      set(i);
    },
    destroy() {
      dead = true;
      ac.abort();
      ro.disconnect();
      io.disconnect();
    },
  };
}
