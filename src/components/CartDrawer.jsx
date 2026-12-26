import { plural, t } from '../i18n/index.js';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext.jsx';
import { contacts } from '../data/site.js';
import { useCopy } from '../hooks/useCopy.js';
import { useDialog } from '../hooks/useDialog.js';

export default function CartDrawer({ open, onClose }) {
  const { items, remove } = useCart();
  const copy = useCopy();
  const dialog = useDialog(open, onClose);
  const order = () =>
    copy(
      `${t('Assalomu alaykum. Quyidagi kitoblar kerak:')}\n${items.map((b, i) => `${i + 1}. ${b.title}`).join('\n')}`,
      t('Ro‘yxat nusxalandi. Telegramga joylang.'),
    );
  return (
    <dialog className="cart" aria-label={t('Savat')} {...dialog}>
      <div className="hh">
        <h2>{t('Savat')}</h2>
        <button type="button" className="x" aria-label={t('Yopish')} onClick={onClose}>
          ×
        </button>
      </div>
      {items.length ? (
        <>
          <div className="ls">
            {items.map((b) => (
              <div className="row" key={b.id}>
                <img src={b.cover} alt="" />
                <span>
                  <b>{b.title}</b>
                  <span className="muted">{plural(b.pages, 'sahifa')}</span>
                </span>
                <button
                  type="button"
                  className="x"
                  aria-label={t('{title}: olib tashlash', { title: b.title })}
                  onClick={() => remove(b.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <p className="muted">{t('Narxlar hali kiritilmagan. Ro‘yxatdan nusxa olib, nashriyotga yuboring.')}</p>
          <button type="button" className="btn" onClick={order}>
            {t('Ro‘yxatdan nusxa olish')}
          </button>
          <a className="btn blue" href={contacts.telegram} target="_blank" rel="noopener">
            {t('Telegramni ochish')}
          </a>
        </>
      ) : (
        <div className="no">
          <p>{t('Savat hozircha bo‘sh')}</p>
          <Link className="btn" to="/kitoblar" onClick={onClose}>
            {t('Kitoblarni ko‘rish')}
          </Link>
        </div>
      )}
    </dialog>
  );
}
