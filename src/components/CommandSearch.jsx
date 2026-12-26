import { t } from '../i18n/index.js';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { books } from '../data/books.js';
import { refs } from '../data/refs.js';
import { menu } from '../data/site.js';
import { useDialog } from '../hooks/useDialog.js';
import { normalize } from '../hooks/normalize.js';

// tezkor qidiruv: Ctrl+K yoki /
export default function CommandSearch({ open, onClose }) {
  const [text, setText] = useState('');
  const dialog = useDialog(open, onClose);
  const list = useRef(null);
  useEffect(() => {
    if (open) setText('');
  }, [open]);

  const q = normalize(text);
  const hit = (...s) => normalize(s.join(' ')).includes(q);
  const rows = [
    ...books
      .filter((b) => hit(b.title, b.author))
      .slice(0, q ? 6 : 4)
      .map((b) => ({ to: `/kitob/${b.id}`, title: b.title, note: b.author, img: b.cover })),
    ...(q
      ? refs
          .filter((r) => hit(r.title, r.author))
          .slice(0, 5)
          .map((r) => ({
            to: `/avtoreferatlar?q=${encodeURIComponent(r.title)}`,
            title: r.title,
            note: t('Avtoreferat, {author}', { author: r.author }),
          }))
      : []),
    ...menu
      .filter(([, label]) => hit(label))
      .slice(0, q ? 3 : 4)
      .map(([to, label]) => ({ to, title: label, note: t('Sahifa') })),
  ];
  const onKeyDown = (e) => {
    const links = [...list.current.querySelectorAll('a')];
    const i = links.indexOf(document.activeElement);
    if (e.key === 'Enter' && i < 0) {
      e.preventDefault();
      links[0]?.click();
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      links[Math.min(i + 1, links.length - 1)]?.focus();
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      links[Math.max(i - 1, 0)]?.focus();
    }
  };
  return (
    <dialog className="find" aria-label={t('Qidiruv')} onKeyDown={onKeyDown} {...dialog}>
      <input
        type="search"
        autoComplete="off"
        placeholder={t('Kitob, muallif yoki avtoreferat')}
        aria-label={t('Qidiruv')}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="find-list" ref={list}>
        {rows.map((r) => (
          <Link key={r.to} to={r.to} onClick={onClose}>
            {r.img && <img src={r.img} alt="" />}
            <span>
              {r.title}
              <small>{r.note}</small>
            </span>
          </Link>
        ))}
        {!rows.length && (
          <p className="muted" style={{ padding: 20 }}>
            {t('Hech narsa topilmadi')}
          </p>
        )}
      </div>
    </dialog>
  );
}
