import { t } from '../i18n/index.js';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { showcase as all } from '../data/books.js';
import { stand } from '../three/books3d.js';
import Icon from './Icon.jsx';

// oldinda turadigan birinchi kitob
const FIRST = 146;
const start = Math.max(
  0,
  all.findIndex((b) => b.id === FIRST),
);
const books = [...all.slice(start), ...all.slice(0, start)];

// bosh sahifadagi supacha va uning ustidagi 3D kitoblar
export default function HeroBooks() {
  const ref = useRef(null);
  const scene = useRef(null);
  const go = useRef(null);
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  go.current = (id) => navigate(`/kitob/${id}`, { viewTransition: true });
  useEffect(() => {
    scene.current = stand(ref.current, books, (id) => go.current(id), setCurrent);
    return () => scene.current.stop();
  }, []);
  const book = books[current];
  const move = (d) => scene.current?.move(d);
  return (
    <div className="pq">
      <div className="p3" ref={ref}>
        <img src={book.cover} alt="" />
      </div>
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
    </div>
  );
}
