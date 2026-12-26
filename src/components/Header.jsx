import { t } from '../i18n/index.js';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { contacts, menu, today } from '../data/site.js';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useRates } from '../hooks/useRates.js';
import BooksMenu from './BooksMenu.jsx';
import CommandSearch from './CommandSearch.jsx';
import Icon from './Icon.jsx';
import LangMenu, { LangButtons } from './LangMenu.jsx';
import Logo from './Logo.jsx';

export default function Header() {
  const { items, show } = useCart();
  const say = useToast();
  const rates = useRates();
  const { pathname, search: params } = useLocation();
  const navigate = useNavigate();
  const box = useRef(null);
  const [now, setNow] = useState(() => new Date());
  const [booksOpen, setBooksOpen] = useState(false);
  const closeBooks = useCallback(() => setBooksOpen(false), []);
  const [up, setUp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onScroll = () => setUp(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    setMenuOpen(false);
    setBooksOpen(false);
  }, [pathname, params]);
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!booksOpen) return undefined;
    const onDown = (e) => !box.current.contains(e.target) && setBooksOpen(false);
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [booksOpen]);
  const find = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q').trim();
    navigate(q ? `/kitoblar?q=${encodeURIComponent(q)}` : '/kitoblar');
    e.currentTarget.reset();
  };
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setBooksOpen(false);
      }
      const typing = /INPUT|TEXTAREA/.test(e.target.tagName);
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const active = ({ isActive }, to) =>
    isActive || (to === '/kitoblar' && pathname.startsWith('/kitob/')) ? 'active' : '';
  return (
    <>
      <header className={`hd${up ? ' up' : ''}${pathname === '/' && params !== '?v=3' && !menuOpen ? ' home' : ''}`}>
        <div className="wrap ut">
          <a href={`mailto:${contacts.email}`}>
            <Icon name="mail" size={16} />
            {contacts.email}
          </a>
          <a href={`tel:${contacts.phone.replace(/ /g, '')}`}>
            <Icon name="phone" size={16} />
            {contacts.phone}
          </a>
          <a href={contacts.telegram} target="_blank" rel="noopener">
            <Icon name="send" size={16} />
            Telegram
          </a>
          {rates.map(([sign, value, change], i) => {
            const down = String(change).startsWith('-');
            return (
              <span key={sign} className={i ? 'rt' : 'rt r'}>
                {sign} {value}
                <em className={down ? 'down' : undefined}>
                  {String(change).replace(/^[+-]/, '')}
                  <Icon name={down ? 'down' : 'up'} size={14} />
                </em>
              </span>
            );
          })}
          <span className="dt">
            <Icon name="calendar" size={16} />
            {today(now)}
          </span>
        </div>
        <div className="wrap" ref={box}>
          <div className="bar">
            <div className="b1">
              <Logo />
              <button
                type="button"
                className="btn sm bb1"
                aria-expanded={booksOpen}
                aria-controls="kitoblar-oynasi"
                onClick={() => setBooksOpen(!booksOpen)}
              >
                <Icon name={booksOpen ? 'close' : 'menu'} />
                {t('Kitoblar')}
              </button>
              <form className="hs1" role="search" onSubmit={find}>
                <Icon name="search" />
                <input type="search" name="q" aria-label={t('Qidiruv')} placeholder={t('Kitob nomi yoki muallif...')} />
                <button className="btn blue sm">{t('Qidirish')}</button>
              </form>
              <div className="ic">
                <button type="button" className="ib sr" aria-label={t('Qidiruv')} onClick={() => setSearch(true)}>
                  <Icon name="search" />
                </button>
                <button
                  type="button"
                  className="ib"
                  aria-label={t('Savat, {n} ta kitob', { n: items.length })}
                  onClick={show}
                >
                  <Icon name="bag" />
                  {items.length > 0 && <b>{items.length}</b>}
                </button>
                <button
                  type="button"
                  className="ib kab"
                  aria-label={t('Kabinet')}
                  onClick={() => say(t('Kabinetga kirish server ulangach ishlaydi.'))}
                >
                  <Icon name="user" />
                </button>
                <button
                  type="button"
                  className="ib mn"
                  aria-label={t('Menyu')}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <Icon name="menu" />
                </button>
                <LangMenu />
              </div>
            </div>
            <nav className="nav" aria-label={t('Asosiy menyu')}>
              {menu.map(([to, label]) => (
                <NavLink key={to} to={to} end className={(s) => active(s, to)}>
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
          {booksOpen && <BooksMenu onClose={closeBooks} />}
        </div>
      </header>
      {booksOpen && <div className="shade" />}
      {menuOpen && (
        <nav className="menu" aria-label={t('Menyu')}>
          {menu.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
          <LangButtons />
        </nav>
      )}
      <CommandSearch open={search} onClose={() => setSearch(false)} />
    </>
  );
}
