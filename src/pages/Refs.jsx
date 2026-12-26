import { plural, t } from '../i18n/index.js';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { refs } from '../data/refs.js';
import { normalize } from '../hooks/normalize.js';
import { useTitle } from '../hooks/useTitle.js';
import { useToast } from '../context/ToastContext.jsx';
import Cta from '../components/Cta.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SearchBox from '../components/SearchBox.jsx';

const by = (key) => (a, b) => a[key].localeCompare(b[key], 'uz');
const SORTS = {
  'Yangi birinchi': (l) => l,
  'Eski birinchi': (l) => [...l].reverse(),
  'Mavzu A-Z': (l) => [...l].sort(by('title')),
  'Mavzu Z-A': (l) => [...l].sort(by('title')).reverse(),
  'Muallif A-Z': (l) => [...l].sort(by('author')),
  'Muallif Z-A': (l) => [...l].sort(by('author')).reverse(),
};
const STEP = 20;

export default function Refs() {
  useTitle(t('Avtoreferatlar'));
  const say = useToast();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [sort, setSort] = useState('Yangi birinchi');
  const [limit, setLimit] = useState(STEP);
  const list = SORTS[sort](refs.filter((r) => normalize(`${r.title} ${r.author}`).includes(normalize(q))));
  // boshqa domendagi faylga <a download> ishlamaydi, shuning uchun avval yuklab olamiz
  const save = async (r) => {
    say(t('Yuklab olinmoqda...'));
    try {
      const res = await fetch(r.pdf);
      if (!res.ok) throw new Error(res.status);
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement('a');
      a.href = url;
      a.download = `${r.author}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      say(t('Fayl yuklanmadi. “Ko‘rish” tugmasi orqali ochib ko‘ring.'));
    }
  };
  return (
    <>
      <PageHero title={t('Avtoreferatlar')}>
        <SearchBox
          value={q}
          onChange={(v) => {
            setLimit(STEP);
            setParams(v ? { q: v } : {}, { replace: true, preventScrollReset: true });
          }}
          placeholder={t('Mavzu yoki muallif...')}
        />
      </PageHero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div className="chips">
          {Object.keys(SORTS).map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={s === sort} onClick={() => setSort(s)}>
              {t(s)}
            </button>
          ))}
        </div>
        <p aria-live="polite" style={{ margin: '52px 0 22px', fontWeight: 550, fontSize: 19 }}>
          {q ? t('Topildi: {n}', { n: plural(list.length, 'avtoreferat') }) : plural(list.length, 'avtoreferat')}
        </p>
        {list.slice(0, limit).map((r) => (
          <Reveal as="article" className="ref" key={r.id}>
            <div>
              <h2>{r.title}</h2>
              <p className="muted">{r.author}</p>
            </div>
            <div className="bb">
              <a className="btn sm white" href={r.pdf} target="_blank" rel="noopener">
                {t('Ko‘rish')}
              </a>
              <button type="button" className="btn sm" onClick={() => save(r)}>
                {t('Yuklab olish')}
              </button>
              <button
                type="button"
                className="btn sm white danger"
                onClick={() => say(t('Shikoyat yuborish uchun tizimga kirish kerak. Bu server ulangach ishlaydi.'))}
              >
                {t('Shikoyat')}
              </button>
            </div>
          </Reveal>
        ))}
        {list.length > limit && (
          <button
            type="button"
            className="btn soft"
            style={{ margin: '28px auto 0', display: 'flex' }}
            onClick={() => setLimit(limit + STEP)}
          >
            {t('Yana ko‘rsatish ({n})', { n: list.length - limit })}
          </button>
        )}
        {!list.length && (
          <div className="empty">
            <b>{t('Hech narsa topilmadi')}</b>
            <p className="muted">{t('Boshqa mavzu yoki ismni sinab ko‘ring.')}</p>
          </div>
        )}
      </section>
      <Cta />
    </>
  );
}
