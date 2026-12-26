import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { LANGS, lang, setLang, t } from '../i18n/index.js';

export const LangButtons = () => (
  <span className="langs" role="group" aria-label={t('Til')}>
    {LANGS.map(([code, , name]) => (
      <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => setLang(code)}>
        {name}
      </button>
    ))}
  </span>
);

export default function LangMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current.contains(e.target))) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);
  const [, short, name] = LANGS.find(([code]) => code === lang);
  return (
    <span className="lm" ref={ref}>
      <button
        type="button"
        className="ib lg"
        aria-label={`${t('Til')}: ${name}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {short}
        <Icon name="chevron" size={16} />
      </button>
      {open && <LangButtons />}
    </span>
  );
}
