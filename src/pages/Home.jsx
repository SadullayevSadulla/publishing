import { t } from '../i18n/index.js';
import { Link, useSearchParams } from 'react-router';
import { books, findBook, showcase } from '../data/books.js';
import { useTitle } from '../hooks/useTitle.js';
import BookCard from '../components/BookCard.jsx';
import Cta from '../components/Cta.jsx';
import { HeroFan, HeroOpen, HeroWall } from '../components/HeroVariants.jsx';
import HeroSwiper from '../components/HeroSwiper.jsx';
import Icon from '../components/Icon.jsx';
import NewsCards from '../components/NewsCards.jsx';
import ProcessStory from '../components/ProcessStory.jsx';
import Reveal from '../components/Reveal.jsx';
import Services from '../components/Services.jsx';
import Stats from '../components/Stats.jsx';
import mark from '../assets/n2.svg';

const More = ({ to, children }) => (
  <Link to={to} className="more">
    {children}
    <Icon name="arrow" />
  </Link>
);

export default function Home() {
  useTitle();
  // vaqtincha: uchta variantdan biri tanlanguncha /#/?v=1, 2, 3
  const v = Number(useSearchParams()[0].get('v')) || 1;
  const Visual = { 2: HeroOpen, 3: HeroFan }[v] ?? HeroWall;
  return (
    <>
      <div className={`hero hv${v}`}>
        <div className="wrap hg">
          <HeroSwiper />
          <Visual />
        </div>
      </div>
      <section className="wrap sec">
        <div className="top">
          <h2 className="h2">{t('Yangi kitoblar')}</h2>
          <More to="/kitoblar">{t('Barcha {n} kitobni ko‘rish', { n: books.length })}</More>
        </div>
        <div className="grid">
          {showcase.map((b, i) => (
            <BookCard key={b.id} book={b} delay={(i % 4) * 70} />
          ))}
        </div>
      </section>
      <ProcessStory />
      <section className="wrap" style={{ paddingTop: 110 }}>
        <div className="top">
          <h2 className="h2">{t('Bizning xizmatlar')}</h2>
        </div>
        <Services />
        <div className="duo">
          <Reveal as={Link} to="/kitoblar" style={{ background: 'var(--soft)' }}>
            <b>{t('Mashhur kitoblar')}</b>
            <More2 />
            <i aria-hidden="true">
              <img src={findBook(148).cover} alt="" />
              <img src={findBook(146).cover} alt="" />
            </i>
          </Reveal>
          <Reveal as={Link} to="/yangiliklar" delay={70} style={{ background: 'var(--blue)', color: '#fff' }}>
            <b>{t('Bizning yangiliklar')}</b>
            <More2 />
            <img src={mark} alt="" className="bk" />
          </Reveal>
        </div>
      </section>
      <section className="wrap sec">
        <div className="top">
          <h2 className="h2">{t('Bizning raqamli ko‘rsatkichlar')}</h2>
        </div>
        <Stats />
      </section>
      <section className="wrap" style={{ paddingBottom: 100 }}>
        <div className="top">
          <h2 className="h2">{t('Yangiliklar')}</h2>
          <More to="/yangiliklar">{t('Barchasini ko‘rish')}</More>
        </div>
        <NewsCards />
      </section>
      <Cta />
    </>
  );
}

const More2 = () => (
  <span>
    {t('Batafsil')}
    <Icon name="arrow" />
  </span>
);
