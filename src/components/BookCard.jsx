import { plural, t } from '../i18n/index.js';
import { Link, useViewTransitionState } from 'react-router';
import { useCart } from '../context/CartContext.jsx';
import { Star } from './Icon.jsx';
import Reveal from './Reveal.jsx';

export default function BookCard({ book, delay }) {
  const { has, add } = useCart();
  const to = `/kitob/${book.id}`;
  const moving = useViewTransitionState(to); // muqova kitob sahifasiga silliq o‘tadi
  return (
    <Reveal as="article" className="card" delay={delay}>
      <Link to={to} viewTransition className="cv">
        <img
          loading="lazy"
          src={book.cover}
          alt={book.title}
          style={{ viewTransitionName: moving ? 'kv' : undefined }}
        />
      </Link>
      <p className="meta">
        <span>{t(book.kind)}</span>
        <span>
          <Star />
          {book.rating}
        </span>
        <span>{plural(book.pages, 'sahifa')}</span>
      </p>
      <h3>
        <Link to={to} viewTransition>
          {book.title}
        </Link>
      </h3>
      <div className="bb">
        <button type="button" className="btn sm" onClick={() => add(book.id)}>
          {has(book.id) ? t('Savatda') : t('Savatga')}
        </button>
        {book.pdf && (
          <a className="btn sm soft" href={book.pdf} target="_blank" rel="noopener">
            {t('Yuklab olish')}
          </a>
        )}
      </div>
    </Reveal>
  );
}
