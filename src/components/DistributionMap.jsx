import { t } from '../i18n/index.js';
import { useEffect, useRef, useState } from 'react';
import { showcase as books } from '../data/books.js';
import { mountMap } from '../three/distributionMap.js';

export default function DistributionMap() {
  const ref = useRef(null);
  const map = useRef(null);
  const [mode, setMode] = useState(0);
  useEffect(() => {
    map.current = mountMap(
      ref.current,
      books.map((b) => b.cover),
      setMode,
    );
    return () => map.current.destroy();
  }, []);
  return (
    <section className="tq" ref={ref} aria-label={t('Tarqatish')}>
      <canvas aria-hidden="true" />
      <div className="tt">
        <h3>{t('Tarqatish')}</h3>
        <p>{t('Kitobingizni keng auditoriyaga onlayn va offlayn tarzda yetkazamiz.')}</p>
        <div className="tg" role="group" aria-label={t('Tarqatish turi')}>
          {[t('Offlayn'), t('Onlayn')].map((t, i) => (
            <button key={t} type="button" aria-pressed={mode === i} onClick={() => map.current.setMode(i)}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
