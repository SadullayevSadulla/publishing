import { t } from '../i18n/index.js';
import { Link } from 'react-router';
import { contacts } from '../data/site.js';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="ft">
      <div className="fg">
        <div>
          <Logo onDark />
          <p>
            {t(
              'Zamonaviy, ishonchli va yuksak sifat tamoyillari asosida ilm-fan, ta’lim va innovatsiya uchun nashriyot platformasi.',
            )}
          </p>
        </div>
        <div>
          <h3>{t('Kitoblar')}</h3>
          <Link to="/">{t('Bosh sahifa')}</Link>
          <Link to="/kitoblar">{t('Kitoblar')}</Link>
          <Link to="/mualliflar">{t('Mualliflar')}</Link>
          <Link to="/yangiliklar">{t('Yangiliklar')}</Link>
        </div>
        <div>
          <h3>{t('Nashr xizmati')}</h3>
          {[t('Nashr qilish'), t('Tahrirlash'), t('Dizayn'), t('Tarqatish')].map((t) => (
            <Link key={t} to="/nashr-xizmati">
              {t}
            </Link>
          ))}
        </div>
        <div>
          <h3>{t('Aloqa')}</h3>
          <span>{contacts.address}</span>
          <a href={`tel:${contacts.phone.replace(/ /g, '')}`}>{contacts.phone}</a>
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <span>
            <a href={contacts.telegram} target="_blank" rel="noopener">
              Telegram
            </a>
            ,{' '}
            <a href={contacts.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
          </span>
        </div>
      </div>
      <div className="pub" aria-hidden="true">
        Publication
      </div>
      <small>{t('© 2026 Khwarezm Publication. Barcha huquqlar himoyalangan.')}</small>
    </footer>
  );
}
