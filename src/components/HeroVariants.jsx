import { t } from '../i18n/index.js';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { books, showcase } from '../data/books.js';
import Icon from './Icon.jsx';

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const N = showcase.length;
const newest = [...books].sort((a, b) => b.id - a.id);
const wall = [0, 1, 2, 3].map((c) => newest.filter((_, i) => i < 28 && i % 4 === c));

// ustiga borilganda yoki fokusda to‘xtaydigan avtomatik almashish
function useAuto(step, key) {
  const [paused, setPaused] = useState(calm);
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(step, 4500);
    return () => clearTimeout(id);
  }, [paused, key]);
  return {
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(calm),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(calm),
  };
}

function Caption({ book, move }) {
  return (
    <div className="pc">
      <button type="button" aria-label={t('Oldingi kitob')} onClick={() => move(-1)}>
        <Icon name="left" />
      </button>
      <Link to={`/kitob/${book.id}`} viewTransition>
        <b>{book.title}</b>
        <span>{book.author}</span>
      </Link>
      <button type="button" aria-label={t('Keyingi kitob')} onClick={() => move(1)}>
        <Icon name="right" />
      </button>
    </div>
  );
}

// 1: sekin suzib turadigan muqovalar devori
export function HeroWall() {
  return (
    <div className="wl">
      <div className="wl-r">
        {wall.map((col, c) => (
          <div className="wl-c" key={c}>
            {/* ikkinchi nusxa harakat uzluksiz ko‘rinishi uchun */}
            {[...col, ...col].map((b, i) => {
              const copy = i >= col.length;
              return (
                <Link
                  key={i}
                  to={`/kitob/${b.id}`}
                  viewTransition
                  aria-label={b.title}
                  aria-hidden={copy || undefined}
                  tabIndex={copy ? -1 : undefined}
                >
                  <img src={b.cover} alt="" />
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const TextPage = ({ i }) => (
  <div className="ob-t">
    <small>{t(showcase[i].kind)}</small>
    <b>{showcase[i].title}</b>
    <span>{showcase[i].author}</span>
    <em>
      {i + 1} / {N}
    </em>
  </div>
);
const Cover = ({ i }) => <img src={showcase[i].cover} alt="" />;

// 2: varaqlanadigan ochiq kitob
export function HeroOpen() {
  const [{ now, next, dir }, set] = useState({ now: 0, next: null, dir: 1 });
  const move = (d) =>
    set((s) => {
      // varaqlanayotganda yana bosilsa, avvalgisi darrov tugaydi
      const from = s.next ?? s.now;
      const to = (from + d + N) % N;
      return calm ? { now: to, next: null, dir: d } : { now: from, next: to, dir: d };
    });
  const auto = useAuto(() => move(1), now);
  // varaq doim o‘ngdan chapga: oldida o‘ng sahifa, orqasida chap sahifa
  const turning = next !== null;
  const a = turning && dir < 0 ? next : now;
  const b = turning && dir > 0 ? next : now;
  return (
    <div className="pq" {...auto}>
      <div className="ob-w">
        <Link className="ob" to={`/kitob/${showcase[now].id}`} viewTransition aria-label={showcase[now].title}>
          <div className="ob-p l">
            <TextPage i={a} />
          </div>
          <div className="ob-p r">
            <Cover i={b} />
          </div>
          {turning && (
            <div
              key={`${now}-${next}`}
              className={`ob-f${dir < 0 ? ' back' : ''}`}
              onAnimationEnd={() => set({ now: next, next: null, dir })}
            >
              <div className="ob-p r">
                <Cover i={a} />
              </div>
              <div className="ob-p l">
                <TextPage i={b} />
              </div>
            </div>
          )}
        </Link>
      </div>
      <Caption book={showcase[turning ? next : now]} move={move} />
    </div>
  );
}

// 3: yelpig‘ich kabi yoyilgan kitoblar
export function HeroFan() {
  const [now, setNow] = useState(3);
  const move = (d) => setNow((i) => (i + d + N) % N);
  const auto = useAuto(() => move(1), now);
  return (
    <div className="pq" {...auto}>
      <div className="fn">
        {showcase.map((b, i) => {
          const d = ((i - now + N + N / 2) % N) - N / 2;
          return (
            <Link
              key={b.id}
              to={`/kitob/${b.id}`}
              viewTransition
              aria-label={b.title}
              className={d ? undefined : 'on'}
              style={{ '--d': d, zIndex: 9 - Math.abs(d), opacity: Math.abs(d) > 3 ? 0 : 1 }}
              onClick={(e) => {
                if (!d) return;
                e.preventDefault();
                setNow(i);
              }}
            >
              <img src={b.cover} alt="" draggable="false" />
            </Link>
          );
        })}
      </div>
      <Caption book={showcase[now]} move={move} />
    </div>
  );
}
