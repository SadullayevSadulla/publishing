import { t } from '../i18n/index.js';
import { steps } from '../data/site.js';
import { useTitle } from '../hooks/useTitle.js';
import Cta from '../components/Cta.jsx';
import PageHero from '../components/PageHero.jsx';
import Services from '../components/Services.jsx';

export default function ServicesPage() {
  useTitle(t('Nashr xizmati'));
  return (
    <>
      <PageHero title={t('Nashr xizmati')} lead={t('Kitobingizni yaratish jarayonida sizga to‘liq yordam beramiz.')} />
      <section className="wrap">
        <Services />
      </section>
      <section className="wrap sec">
        <div className="top">
          <h2 className="h2">{t('Nashr jarayoni')}</h2>
        </div>
        <ol className="stp">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <div className="n">
                <b>{i + 1}</b>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Cta
        title={t('Kitobingizni nashr ettirmoqchimisiz?')}
        text={t('Bizning mutaxassislarimiz sizga har bir bosqichda yordam berishga tayyor.')}
        button={t('Murojaat qilish')}
      />
    </>
  );
}
