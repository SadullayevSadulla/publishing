import { t } from '../i18n/index.js';
import { Link } from 'react-router';
import PageHero from '../components/PageHero.jsx';

export default function NotFound() {
  return (
    <PageHero title={t('Sahifa topilmadi')} lead={t('Manzil o‘zgargan yoki noto‘g‘ri yozilgan bo‘lishi mumkin.')}>
      <Link className="btn" to="/">
        {t('Bosh sahifaga qaytish')}
      </Link>
    </PageHero>
  );
}
