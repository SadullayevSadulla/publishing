import { useState } from 'react';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext.jsx';
import { books, KINDS } from '../data/books.js';
import { t } from '../i18n/index.js';
import Icon, { Star } from './Icon.jsx';

const newest = [...books].sort((a, b) => b.id - a.id);
const url = (kind) => (kind ? `/kitoblar?tur=${encodeURIComponent(kind)}` : '/kitoblar');

// "Kitoblar" tugmasi ochadigan oyna: chapda kategoriyalar, o‘ngda shu kategoriyaning yangi kitoblari
export default function BooksMenu({ onClose }) {
  const [kind, setKind] = useState(null);
  const { has, add } = useCart();
  const list = newest.filter((b) => !kind || b.kind === kind).slice(0, 4);
  return (
    <div className="bm" id="kitoblar-oynasi">
      <div className="bm-k">
        <h2>{t('Kategoriyalar')}</h2>
        {KINDS.map((k) => (
          <Link
            key={k}
            to={url(k)}
            className={k === kind ? 'on' : undefined}
            onClick={onClose}
            onPointerEnter={() => setKind(k)}
            onFocus={() => setKind(k)}
          >
            {t(k)}
            <small>{books.filter((b) => b.kind === k).length}</small>
          </Link>
        ))}
      </div>
      <div className="bm-b">
        <div className="bm-t">
          <h2>{kind ? t(kind) : t('Yangi kitoblar')}</h2>
          <Link to={url(kind)} className="more" onClick={onClose}>
            {t('Barchasi')}
            <Icon name="arrow" />
          </Link>
        </div>
        <div className="bm-g">
          {list.map((b) => (
            <article key={b.id}>
              <Link to={`/kitob/${b.id}`} onClick={onClose}>
                <img src={b.cover} alt="" />
                <b>{b.title}</b>
              </Link>
              <div>
                <span className="muted">
                  <Star />
                  {b.rating}
                </span>
                <button
                  type="button"
                  className="btn sm soft"
                  onClick={() => {
                    if (has(b.id)) onClose();
                    add(b.id);
                  }}
                >
                  {has(b.id) ? t('Savatda') : t('Savatga')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
