import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/site.js';

function Counter({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return undefined;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1300));
        setN(Math.round(to * (1 - (1 - t) ** 4)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <b ref={ref}>{n}+</b>;
}

export default function Stats() {
  return (
    <div className="nm">
      {stats.map(([n, label]) => (
        <div key={label}>
          <Counter to={n} />
          <p>{label}</p>
        </div>
      ))}
    </div>
  );
}
