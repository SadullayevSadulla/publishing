// 3D sahnalar: stand (bosh sahifa), process (nashr jarayoni), one (kitob sahifasi).
// process va one tozalash funksiyasini, stand esa { move, stop } qaytaradi.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const newCanvas = (host) => {
  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  host.prepend(c);
  return c;
};
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  W = 2.1,
  H = 2.82,
  B = 0.035;
const img = (src) =>
  new Promise((r, x) => {
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = x;
    i.src = src;
  });
function pages(rot) {
  const k = document.createElement('canvas');
  k.width = 64;
  k.height = 128;
  const g = k.getContext('2d');
  g.fillStyle = '#f4f1ea';
  g.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 64; i += 2) {
    g.fillStyle = `rgba(120,110,95,${0.08 + ((i * 37) % 16) / 100})`;
    g.fillRect(i, 0, 1, 128);
  }
  const t = new T.CanvasTexture(k);
  t.colorSpace = T.SRGBColorSpace;
  if (rot) {
    t.rotation = Math.PI / 2;
    t.center.set(0.5, 0.5);
  }
  return new T.MeshStandardMaterial({ map: t, roughness: 0.95 });
}
async function book(b, d) {
  const i = await img(b.cover),
    k = document.createElement('canvas');
  k.width = k.height = 1;
  const x = k.getContext('2d');
  x.drawImage(i, 0, 0, 40, i.height, 0, 0, 1, 1);
  const c = x.getImageData(0, 0, 1, 1).data,
    m = new T.MeshStandardMaterial({ color: new T.Color(`rgb(${c[0]},${c[1]},${c[2]})`), roughness: 0.5 }),
    t = new T.Texture(i);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  const G = new T.Group(),
    add = (g, mm, x, y, z) => {
      const o = new T.Mesh(g, mm);
      o.position.set(x, y, z);
      G.add(o);
    };
  const cv = new RoundedBoxGeometry(W, H, B, 2, 0.016);
  add(cv, m, 0, 0, d / 2);
  add(cv, m, 0, 0, -d / 2);
  add(new RoundedBoxGeometry(B, H, d + B, 2, 0.016), m, -W / 2 + B / 2, 0, 0);
  const p = pages(),
    q = pages(1);
  add(new T.BoxGeometry(W - 0.09, H - 0.11, d - B), [p, p, q, q, p, p], -0.02, 0, 0);
  add(new T.PlaneGeometry(W - 0.012, H - 0.012), new T.MeshLambertMaterial({ map: t }), 0, 0, d / 2 + B / 2 + 0.003);
  G.userData.id = b.id;
  return G;
}
function stage(host, canvas, fov) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.toneMapping = T.NoToneMapping;
  const S = new T.Scene();
  S.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
  S.environmentIntensity = 0.6;
  const L = new T.DirectionalLight('#fff', 1.35);
  L.position.set(-5, 9, 10);
  S.add(L);
  S.add(new T.AmbientLight('#fff', 1.02));
  const cam = new T.PerspectiveCamera(fov, 1, 0.1, 100);
  const size = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  size();
  return {
    R,
    S,
    cam,
    stop() {
      ro.disconnect();
      R.dispose();
      R.forceContextLoss();
      canvas.remove();
    },
  };
}
function drag(host, fn, tap, signal) {
  let on = false,
    x = 0,
    mv = 0,
    v = 0;
  host.addEventListener(
    'pointerdown',
    (e) => {
      on = true;
      x = e.clientX;
      mv = 0;
    },
    { signal },
  );
  addEventListener(
    'pointermove',
    (e) => {
      if (!on) return;
      const d = e.clientX - x;
      x = e.clientX;
      mv += Math.abs(d);
      v = d;
      fn(d);
    },
    { signal },
  );
  const up = (e) => {
    if (on && mv < 6 && e.type === 'pointerup' && host.contains(e.target)) tap?.(e);
    on = false;
  };
  addEventListener('pointerup', up, { signal });
  addEventListener('pointercancel', up, { signal });
  return () => {
    if (on) return 0;
    v *= 0.94;
    return v;
  };
}
// supachadagi kitoblar: bittasi oldinda, ikki yonida bittadan
export function stand(host, list, open, onChange) {
  const ac = new AbortController(),
    { signal } = ac,
    N = list.length;
  let dead = false,
    st,
    io,
    to = 0,
    shown = 0,
    wait = 0;
  const pick = () => {
    const i = ((Math.round(to) % N) + N) % N;
    if (i !== shown) onChange((shown = i));
  };
  const move = (d) => {
    to = Math.round(to) + d;
    wait = -4;
    pick();
  };
  (async () => {
    try {
      const canvas = newCanvas(host);
      st = stage(host, canvas, 19);
      const { R, S, cam } = st;
      const bs = await Promise.all(list.map((b) => book(b, 0.36)));
      if (dead) return;
      const floor = -H / 2;
      // kitob ostidagi yumshoq soya
      const k = document.createElement('canvas');
      k.width = k.height = 128;
      const g = k.getContext('2d'),
        rg = g.createRadialGradient(64, 64, 8, 64, 64, 64);
      rg.addColorStop(0, 'rgba(6,12,70,.62)');
      rg.addColorStop(1, 'rgba(6,12,70,0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, 128, 128);
      const shade = new T.MeshBasicMaterial({ map: new T.CanvasTexture(k), transparent: true, depthWrite: false });
      bs.forEach((b) => {
        const m = new T.Mesh(new T.PlaneGeometry(W * 1.5, 1.5), shade);
        m.rotation.x = -Math.PI / 2;
        m.position.set(0.1, floor + 0.012, 0.1);
        b.add(m);
        S.add(b);
      });
      const disc = (radius, h, y, color) => {
        const m = new T.Mesh(new T.CylinderGeometry(radius, radius, h, 96), new T.MeshBasicMaterial({ color }));
        m.position.set(0, y - h / 2, -0.35);
        S.add(m);
      };
      disc(2.12, 0.1, floor, '#6f85ff');
      disc(2.14, 0.035, floor - 0.1, '#d6fb5a');
      disc(2.12, 0.12, floor - 0.135, '#1c33c8');
      const ray = new T.Raycaster(),
        pt = new T.Vector2();
      let at = 0,
        t0 = 0,
        idle = 1,
        over = false,
        vis = true,
        mx = 0,
        px = 0,
        last = performance.now();
      const hit = (e) => {
        const r = canvas.getBoundingClientRect();
        pt.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
        ray.setFromCamera(pt, cam);
        let o = ray.intersectObjects(
          bs.filter((b) => b.visible),
          true,
        )[0]?.object;
        while (o && !o.userData.id) o = o.parent;
        return o;
      };
      drag(
        host,
        (d) => {
          to -= d * 0.006;
          idle = 0;
          wait = -4;
          pick();
        },
        (e) => {
          const o = hit(e);
          if (!o) return;
          let u = (((bs.indexOf(o) - Math.round(to)) % N) + N) % N;
          if (u > N / 2) u -= N;
          if (u) move(u);
          else open(o.userData.id);
        },
        signal,
      );
      host.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = host.getBoundingClientRect();
          over = true;
          mx = (e.clientX - r.left) / r.width - 0.5;
          host.style.cursor = hit(e) ? 'pointer' : 'grab';
        },
        { signal },
      );
      host.addEventListener(
        'pointerleave',
        () => {
          over = false;
          mx = 0;
        },
        { signal },
      );
      io = new IntersectionObserver((e) => (vis = e[0].isIntersecting));
      io.observe(host);
      const frame = (n) => {
        if (dead) return;
        requestAnimationFrame(frame);
        const dt = Math.min(0.05, Math.max(0, (n - last) / 1000));
        last = n;
        if (!vis || !host.clientWidth) return;
        t0 += dt;
        idle += dt;
        if (idle > 0.25) to = Math.round(to);
        if (!calm && !over && !host.parentElement.contains(document.activeElement)) wait += dt;
        if (wait > 4) {
          to = Math.round(to) + 1;
          wait = 0;
          pick();
        }
        at = calm ? to : at + (to - at) * Math.min(1, dt * 5);
        // sahna har qanday enga to‘liq sig‘adi
        const z = Math.max(3.75, 4.4 / cam.aspect) / (2 * Math.tan((cam.fov * Math.PI) / 360));
        cam.position.set(0, 1.5, z);
        cam.lookAt(0, -0.1, 0);
        px += (mx - px) * Math.min(1, dt * 5);
        const q = calm ? 1 : 1 - (1 - Math.min(1, t0 / 1.1)) ** 4;
        bs.forEach((b, i) => {
          let u = (((i - at) % N) + N) % N;
          if (u > N / 2) u -= N;
          const a = Math.abs(u),
            s = Math.sign(u),
            near = Math.min(1, a),
            front = 1 - near;
          // yondan chiqayotgan kitob kichrayib, oldingining orqasiga yashirinadi
          const out = Math.min(1, Math.max(0, a - 1)),
            size = (1 - near * 0.26) * (1 - out) * (0.7 + 0.3 * q);
          b.visible = size > 0.02;
          b.scale.setScalar(Math.max(0.001, size));
          b.position.set(
            s * (near * 1.36 - out * 0.9) * q,
            floor * (1 - size), // hamma kitob supachada turadi
            0.7 * front - near * 0.7 - out * 0.5,
          );
          b.rotation.set(0, 0.34 * front - s * near * 0.62 + px * 0.9 * front + (1 - q) * 1.2, 0);
        });
        R.render(S, cam);
      };
      requestAnimationFrame((n) => {
        if (dead) return;
        frame(n);
        host.classList.add('live');
      });
    } catch (e) {
      console.warn('3D', e);
    }
  })();
  return {
    move,
    stop() {
      dead = true;
      ac.abort();
      io?.disconnect();
      st?.stop();
      host.classList.remove('live');
    },
  };
}
export function one(host, b, onReady) {
  let dead = false,
    st;
  const ac = new AbortController(),
    { signal } = ac;
  (async () => {
    try {
      const g = await book(b, Math.max(0.22, Math.min(0.62, b.pages / 850)));
      if (dead) return;
      const c = newCanvas(host);
      st = stage(host, c, 28);
      const { R, S, cam } = st;
      S.add(g);
      cam.position.set(0, 0.3, 7.6);
      cam.lookAt(0, 0, 0);
      let ry = calm ? 0.52 : -0.7,
        to = 0.52,
        last = performance.now();
      const inert = drag(host, (d) => (to += d * 0.011), null, signal);
      let shown = false;
      const f = (n) => {
        if (dead) return;
        requestAnimationFrame(f);
        const dt = Math.min(0.05, Math.max(0, (n - last) / 1000));
        last = n;
        to += inert() * 0.011;
        ry += (to - ry) * Math.min(1, dt * 4);
        g.rotation.set(0.04, ry + (calm ? 0 : Math.sin(n * 0.0008) * 0.1), 0);
        g.position.y = calm ? 0 : Math.sin(n * 0.0013) * 0.05;
        R.render(S, cam);
        if (!shown) {
          shown = true;
          onReady?.();
        }
      };
      requestAnimationFrame(f);
    } catch (e) {
      console.warn('3D', e);
    }
  })();
  return () => {
    dead = true;
    ac.abort();
    st?.stop();
  };
}

/* nashr jarayoni: varaqlardan kitobgacha */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  },
  mix = (a, b, t) => a + (b - a) * t;
export function process(sec, list, onStep) {
  const ac = new AbortController(),
    { signal } = ac,
    ios = [];
  let dead = false,
    st;
  (async () => {
    try {
      const host = sec.querySelector('.ps3');
      await new Promise((r) => {
        const o = new IntersectionObserver(
          (e) => {
            if (e[0].isIntersecting) {
              o.disconnect();
              r();
            }
          },
          { rootMargin: '120% 0px' },
        );
        o.observe(sec);
        ios.push(o);
      });
      if (dead) return;
      const canvas = newCanvas(host);
      await document.fonts.load('30px "Marck Script"', 'Aa‘').catch(() => 0);
      if (dead) return canvas.remove();
      st = stage(host, canvas, 30);
      const { R, S, cam } = st;
      S.environmentIntensity = 0.42;
      S.children.filter((l) => l.isAmbientLight).forEach((l) => (l.intensity = 0.55));
      for (const [c, i, x, y, z] of [
        ['#2F4BFF', 34, -6, 2, -3],
        ['#7FD9DF', 14, 6, -2, -3],
      ]) {
        const l = new T.PointLight(c, i, 30, 1.5);
        l.position.set(x, y, z);
        S.add(l);
      }
      const b = list.find((x) => x.id === 146),
        D = 0.5,
        N = innerWidth < 760 ? 22 : 34,
        pw = W - 0.09,
        ph = H - 0.11;
      const tx = (w, h, f) => {
        const k = document.createElement('canvas');
        k.width = w;
        k.height = h;
        f(k.getContext('2d'));
        const t = new T.CanvasTexture(k);
        t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      };
      const TX =
        'Ekonometrik modellar iqtisodiy ko‘rsatkichlar orasidagi bog‘lanishni son bilan ifodalaydi. Model tuzishdan oldin kuzatuv ma’lumotlari yig‘iladi va tekshiriladi. ';
      const paper = tx(512, 688, (g) => {
        g.fillStyle = '#cfc8b8';
        g.fillRect(0, 0, 512, 688);
        g.fillStyle = '#f4efe3';
        g.fillRect(3, 3, 506, 682);
        g.fillStyle = '#26345f';
        g.font = '27px "Marck Script"';
        let y = 70,
          l = '';
        for (const w of (TX + TX + TX).split(' ')) {
          if (g.measureText(l + w).width > 420) {
            g.fillText(l, 46, y);
            y += 37;
            l = '';
            if (y > 640) break;
          }
          l += w + ' ';
        }
      });
      const marks = tx(512, 688, (g) => {
        g.strokeStyle = '#E5263F';
        g.lineWidth = 5;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(50, 98);
        g.bezierCurveTo(140, 86, 220, 112, 300, 96);
        g.stroke();
        g.beginPath();
        g.ellipse(330, 212, 82, 24, -0.08, 0, 7);
        g.stroke();
        for (const y of [330, 338]) {
          g.beginPath();
          g.moveTo(48, y);
          g.lineTo(230, y + 3);
          g.stroke();
        }
        g.beginPath();
        g.moveTo(60, 470);
        for (let i = 0; i < 9; i++) g.quadraticCurveTo(72 + i * 26, 456, 86 + i * 26, 470);
        g.stroke();
        g.font = '34px "Marck Script"';
        g.fillStyle = '#E5263F';
        g.fillText('to‘g‘rilansin', 290, 560);
      });
      const mp = new T.MeshLambertMaterial({ map: paper, side: T.DoubleSide, color: '#e9e6df' }),
        mm = new T.MeshBasicMaterial({
          map: marks,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        }),
        pg = new T.PlaneGeometry(pw, ph, 8, 1),
        root = new T.Group(),
        bk = new T.Group();
      S.add(root);
      root.add(bk);
      const rn = (i) => {
        const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
        return x - Math.floor(x);
      };
      const sh = [...Array(N)].map((_, i) => {
        const m = new T.Mesh(pg, mp);
        m.add(new T.Mesh(pg, mm));
        m.children[0].position.z = 0.006;
        bk.add(m);
        const a = rn(i) * 6.28,
          r = 1.6 + rn(i + 50) * 3.6;
        m.userData = {
          x: (rn(i + 61) - 0.36) * 6.4,
          y: (rn(i + 90) - 0.5) * 5,
          z: -3.4 + rn(i + 13) * 3.8,
          rx: (rn(i + 7) - 0.5) * 2.2,
          ry: (rn(i + 21) - 0.5) * 3,
          rz: (rn(i + 33) - 0.5) * 2.4,
          s: rn(i + 3),
        };
        return m;
      });
      // kitob qismlari
      const whole = await book(b, D),
        [front, back, spine, blk, art] = whole.children;
      whole.children.slice().forEach((o) => bk.add(o));
      const base = [front, back, spine].map((o) => o.position.clone());
      // muqova rasmi old qopqoqqa yopishadi: u bilan birga yashirinadi va harakatlanadi
      art.position.sub(front.position);
      front.add(art);
      const others = await Promise.all(list.filter((x) => x.id !== 146).map((x) => book(x, 0.34)));
      if (dead) return;
      others.forEach((o) => root.add(o));
      const bars = [...sec.querySelectorAll('li i')];
      let s = 0,
        cur = 0,
        vis = true,
        last = performance.now(),
        mx = 0,
        px = 0;
      addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType === 'mouse') mx = e.clientX / innerWidth - 0.5;
        },
        { signal },
      );
      const io = new IntersectionObserver((e) => (vis = e[0].isIntersecting));
      io.observe(sec);
      ios.push(io);
      const e3 = (x) => 1 - (1 - cl(x)) ** 3;
      (function frame(n) {
        if (dead) return;
        requestAnimationFrame(frame);
        const dt = cl((n - last) / 1000, 0, 0.05);
        last = n;
        if (!vis || !host.clientWidth) return;
        const q = sec.getBoundingClientRect(),
          to = cl(-q.top / (q.height - innerHeight)) * 5;
        s = calm ? to : s + (to - s) * Math.min(1, dt * 6);
        px += (mx - px) * Math.min(1, dt * 3);
        const c = Math.min(4, Math.floor(s + 0.02));
        if (c !== cur) {
          cur = c;
          onStep(c);
        }
        bars.forEach((x, i) => (x.style.transform = `scaleX(${cl(s - i)})`));
        const w = cam.aspect > 1.05,
          t = calm ? 0 : n * 0.001,
          A = ss(0.75, 1.35, s),
          C = ss(1.8, 2.35, s),
          K = ss(3, 3.6, s),
          E = ss(3.95, 4.6, s);
        sh.forEach((m, i) => {
          const u = m.userData,
            sl = Math.min(8, Math.floor((i / N) * 9)),
            f = (sl - 4) / 8,
            d = cl(A * 1.35 - (i / N) * 0.35),
            g = cl(C * 1.35 - (i / N) * 0.35),
            k = d * d * (3 - 2 * d),
            h = g * g * (3 - 2 * g);
          const sx = u.x * (w ? 1 : 0.5),
            sy = u.y + Math.sin(t * 0.5 + u.s * 9) * 0.25,
            fx = f * (w ? 4.1 : 2.3) + (w ? -0.2 : 0),
            fy = -f * f * 2.1 + 0.25,
            fz = i * 0.02 - 0.4,
            sc = mix(mix(0.62, w ? 0.66 : 0.56, k), 1, h);
          m.scale.setScalar(sc);
          m.position.set(
            mix(mix(sx, fx, k), -0.02, h),
            mix(mix(sy, fy, k), 0, h),
            mix(mix(u.z, fz, k), (i / (N - 1) - 0.5) * (D - B - 0.02), h),
          );
          m.rotation.set(
            mix(u.rx + t * 0.12 * (u.s - 0.5), 0, k),
            mix(mix(u.ry + t * 0.2 * (u.s - 0.5), -0.12, k), 0, h),
            mix(mix(u.rz, -f * 0.75, k), 0, h),
          );
          m.visible = K < 0.98;
        });
        mm.opacity = ss(1.05, 1.5, s) * (1 - ss(1.8, 2.2, s));
        blk.visible = K >= 0.98;
        // muqova: dizayn bosqichida ochiq turadi, bosmada yopiladi
        const I = ss(2.05, 2.75, s),
          o = 1 - K,
          fin = (m, p, x, y, z, ry) => {
            m.visible = I > 0.01;
            m.position.set(mix(x, p.x, K) + (1 - I) * x * 2.2, mix(y, p.y, K) + (1 - I) * 2, mix(z, p.z, K));
            m.rotation.y = ry * o + (1 - I) * 2.4 * Math.sign(x || 1);
          };
        fin(front, base[0], 1.5, 0.1, 1.3, -0.35);
        fin(back, base[1], -1.5, -0.1, -1.3, -0.35);
        fin(spine, base[2], -2.75, 0, 0.3, -0.35);
        bk.rotation.set(
          0.06 * C,
          mix(0, 0.5, C) + (calm ? 0 : Math.sin(t * 0.6) * 0.07) + px * 0.5 + K * Math.PI * 2 - (1 - ss(3.5, 4, s)) * 0,
          0,
        );
        bk.position.y = calm ? 0 : Math.sin(t * 0.9) * 0.05;
        const z = mix(mix(1, w ? 0.8 : 0.5, ss(1.9, 2.5, s) * (1 - K)), w ? 0.74 : 0.62, E);
        bk.scale.setScalar(z);
        others.forEach((g, i) => {
          const a = ((i + 1) / (others.length + 1)) * Math.PI * 2 + t * 0.22 + px,
            r = mix(0.2, w ? 2.95 : 2.1, e3(E * 1.2 - i * 0.03));
          g.visible = E > 0.01;
          g.position.set(
            Math.sin(a) * r,
            Math.sin(a * 2 + i) * 0.35 + Math.cos(a) * 0.3,
            -1.1 + Math.cos(a) * r * 0.75,
          );
          g.rotation.set(0, Math.sin(a) * -0.35 + (1 - E) * 5, Math.sin(i * 2.1) * 0.12);
          g.scale.setScalar(0.52 * E + 0.001);
        });
        cam.position.set(px * 0.9, 0.15, mix(9.2, 10.2, E));
        cam.lookAt(0, 0, 0);
        const W2 = host.clientWidth,
          H2 = host.clientHeight;
        cam.setViewOffset(W2, H2, w ? -W2 * 0.17 : 0, w ? 0 : H2 * 0.17, W2, H2);
        if (!w) {
          cam.position.z *= 1.28;
        }
        R.render(S, cam);
      })(performance.now());
    } catch (e) {
      console.warn('3D', e);
    }
  })();
  return () => {
    dead = true;
    ac.abort();
    ios.forEach((o) => o.disconnect());
    st?.stop();
  };
}
