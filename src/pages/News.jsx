import { t } from '../i18n/index.js';
import { Link } from 'react-router';
import { news } from '../data/news.js';
import { useTitle } from '../hooks/useTitle.js';
import Cta from '../components/Cta.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';

const Item = ({ item, ...rest }) => (
  <Reveal as={Link} to={`/yangilik/${item.id}`} {...rest}>
    {item.image && <img src={item.image} alt="" />}
    <span className="t">
      <span className="muted">{item.date}</span>
      <h2>{item.title}</h2>
      <span className="clip">{item.text[0]}</span>
      <span className="more">
        {t('Batafsil o‘qish')}
        <Icon name="arrow" />
      </span>
    </span>
  </Reveal>
);

export default function News() {
  useTitle(t('Yangiliklar'));
  const [first, ...rest] = news;
  return (
    <>
      <PageHero title={t('Yangiliklar')} />
      <section className="wrap" style={{ paddingBottom: 72 }}>
        <Item item={first} className="lead-news" />
        <div className="two">
          {rest.map((n, i) => (
            <Item key={n.id} item={n} delay={(i % 2) * 70} />
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
