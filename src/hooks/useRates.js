import { useEffect, useState } from 'react';
import { rates } from '../data/site.js';

const SIGNS = { USD: '$', EUR: '€', RUB: '₽' };

// Markaziy bank kursi; internet bo‘lmasa site.js dagi oxirgi qiymat turadi
export function useRates() {
  const [list, setList] = useState(rates);
  useEffect(() => {
    const ac = new AbortController();
    fetch('https://cbu.uz/uz/arkhiv-kursov-valyut/json/', { signal: ac.signal })
      .then((r) => r.json())
      .then((all) => {
        const next = Object.entries(SIGNS).map(([code, sign]) => {
          const { Rate, Diff } = all.find((x) => x.Ccy === code);
          return [sign, Rate, Diff > 0 ? `+${Diff}` : Diff];
        });
        setList(next);
      })
      .catch(() => {});
    return () => ac.abort();
  }, []);
  return list;
}
