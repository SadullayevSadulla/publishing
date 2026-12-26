import { plural, t } from '../i18n/index.js';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { books, findBook } from '../data/books.js';
import { useCart } from '../context/CartContext.jsx';
import { useTitle } from '../hooks/useTitle.js';
import { one } from '../three/books3d.js';
import BookCard from '../components/BookCard.jsx';
import NotFound from './NotFound.jsx';

function Book3D({ book }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const stop = one(ref.current, book, () => setReady(true));
    return () => {
      stop();
      setReady(false);
    };
  }, [book]);
  return (
    <div className={`v3${ready ? ' ready' : ''}`} ref={ref}>
      <img src={book.cover} alt={t('{title} muqovasi', { title: book.title })} />
    </div>
  );
}

export default function Book() {
  const book = findBook(useParams().id);
  const { has, add } = useCart();
  useTitle(book?.title);
  if (!book) return <NotFound />;
  const near = (b) => b.kind === book.kind || b.author === book.author;
  const others = books
    .filter((b) => b.id !== book.id)
    .sort((a, b) => near(b) - near(a))
    .slice(0, 4);
  const facts = [
    [t('Kategoriya'), t(book.kind)],
    [t('Til'), t(book.lang)],
    ['ISBN', book.isbn],
    [t('Hajmi'), plural(book.pages, 'sahifa')],
  ].filter(([, v]) => v);
  return (
    <>
      <div className="sky">
        <div className="wrap">
          <div className="crumb">
            <Link to="/">{t('Bosh sahifa')}</Link> / <Link to="/kitoblar">{t('Kitoblar')}</Link> / {book.title}
          </div>
          <div className="bk-top">
            <div>
              <Book3D key={book.id} book={book} />
            </div>
            <div>
              <span className="tag">{t(book.kind)}</span>
              <h1 className={book.title.length > 60 ? 'long' : ''}>{book.title}</h1>
              <p style={{ margin: '22px 0 30px', fontSize: 19 }}>
                {t('Muallif:')}{' '}
                <Link to={`/kitoblar?q=${encodeURIComponent(book.author)}`} style={{ fontWeight: 550 }}>
                  {book.author}
                </Link>
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn" onClick={() => add(book.id)}>
                  {has(book.id) ? t('Savatda') : t('Savatga')}
                </button>
                {book.pdf && (
                  <a className="btn white" href={book.pdf} target="_blank" rel="noopener">
                    {t('Yuklab olish')}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="wrap info">
        <dl>
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="txt">
          {book.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            <a className="ul" href={`https://www.publishing.uz/kitob/${book.id}`} target="_blank" rel="noopener">
              {t('publishing.uz sahifasini ochish')}
            </a>
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div className="top">
          <h2 className="h2">{t('Boshqa kitoblar')}</h2>
        </div>
        <div className="grid">
          {others.map((b, i) => (
            <BookCard key={b.id} book={b} delay={i * 70} />
          ))}
        </div>
      </section>
    </>
  );
}
