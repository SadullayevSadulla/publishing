import { plural, t } from '../i18n/index.js';
import { useSearchParams } from 'react-router';
import { books, KINDS } from '../data/books.js';
import { normalize } from '../hooks/normalize.js';
import { useTitle } from '../hooks/useTitle.js';
import { useToast } from '../context/ToastContext.jsx';
import BookCard from '../components/BookCard.jsx';
import Cta from '../components/Cta.jsx';
import PageHero from '../components/PageHero.jsx';
import SearchBox from '../components/SearchBox.jsx';

const ALL = 'Barchasi';
const SORTS = ['Ommabop', 'Arzon narx', 'Qimmat narx', 'Yangi'];

export default function Catalog() {
  useTitle(t('Kitoblar katalogi'));
  const say = useToast();
  const [params, setParams] = useSearchParams(); // ?q=&tur=&tartib=
  const q = params.get('q') || '';
  const kind = params.get('tur') || ALL;
  const sort = params.get('tartib') || SORTS[0];
  const set = (key, value, empty) =>
    setParams(
      (p) => {
        if (value === empty) p.delete(key);
        else p.set(key, value);
        return p;
      },
      { replace: true, preventScrollReset: true },
    );

  let list = books.filter(
    (b) => (kind === ALL || b.kind === kind) && normalize(`${b.title} ${b.author}`).includes(normalize(q)),
  );
  if (sort === 'Yangi') list = [...list].sort((a, b) => b.id - a.id);
  const filtered = q || kind !== ALL;
  const onSort = (s) => {
    if (s.includes('narx')) return say(t('Narxlar hali kiritilmagan, shuning uchun narx bo‘yicha saralab bo‘lmaydi.'));
    return set('tartib', s, SORTS[0]);
  };
  return (
    <>
      <PageHero title={t('Kitoblar katalogi')}>
        <SearchBox value={q} onChange={(v) => set('q', v, '')} placeholder={t('Kitob nomi yoki muallif...')} />
      </PageHero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div className="chips">
          {[ALL, ...KINDS].map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => set('tur', k, ALL)}>
              {t(k)} <small>{k === ALL ? books.length : books.filter((b) => b.kind === k).length}</small>
            </button>
          ))}
        </div>
        <div className="top" style={{ margin: '56px 0 28px' }}>
          <p aria-live="polite" style={{ fontWeight: 550, fontSize: 19 }}>
            {filtered ? t('Topildi: {n}', { n: plural(list.length, 'kitob') }) : plural(list.length, 'kitob')}
          </p>
          <div className="sorts">
            {SORTS.map((s) => (
              <button key={s} type="button" aria-pressed={sort === s} onClick={() => onSort(s)}>
                {t(s)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((b, i) => (
            <BookCard key={b.id} book={b} delay={(i % 4) * 70} />
          ))}
          {!list.length && (
            <div className="empty">
              <b>{t('Hech narsa topilmadi')}</b>
              <p className="muted">{t('Boshqa nom yoki turni sinab ko‘ring.')}</p>
            </div>
          )}
        </div>
      </section>
      <Cta />
    </>
  );
}
