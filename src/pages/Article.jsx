import { t } from '../i18n/index.js';
import { Link, useParams } from 'react-router';
import { findNews, news } from '../data/news.js';
import { useTitle } from '../hooks/useTitle.js';
import NotFound from './NotFound.jsx';

export default function Article() {
  const item = findNews(useParams().id);
  useTitle(item?.title);
  if (!item) return <NotFound />;
  return (
    <>
      <article>
        <div className="sky">
          <div className="wrap art">
            <div className="crumb">
              <Link to="/">{t('Bosh sahifa')}</Link> / <Link to="/yangiliklar">{t('Yangiliklar')}</Link>
            </div>
            <h1>{item.title}</h1>
            <p className="muted">{item.date}</p>
            {item.image && <img src={item.image} alt="" />}
          </div>
        </div>
        <div className="wrap art txt">
          {item.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </article>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div className="top">
          <h2 className="h2">{t('Boshqa yangiliklar')}</h2>
        </div>
        <div className="news">
          {news
            .filter((n) => n.id !== item.id)
            .slice(0, 3)
            .map((n) => (
              <Link key={n.id} to={`/yangilik/${n.id}`}>
                {n.image && <img src={n.image} alt="" loading="lazy" />}
                <span className="muted">{n.date}</span>
                <b>{n.title}</b>
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
