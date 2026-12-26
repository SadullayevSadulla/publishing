import { t } from '../i18n/index.js';
import { useEffect, useRef, useState } from 'react';
import { showcase as books } from '../data/books.js';
import { steps } from '../data/site.js';
import { process } from '../three/books3d.js';

// scroll qilganda varaqlardan kitob yig‘iladigan 3D sahna
export default function ProcessStory() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  useEffect(() => process(ref.current, books, setStep), []);
  return (
    <section className="pr" ref={ref} aria-label={t('Nashr jarayoni')}>
      <div className="ps3">
        <h2>{t('Nashr jarayoni')}</h2>
        <div className="pt">
          {steps.map(([title, text], i) => (
            <div key={title} className={i === step ? 'on' : i < step ? 'was' : ''}>
              <b>{title}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <ol aria-hidden="true">
          {steps.map(([title]) => (
            <li key={title}>
              <i />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
