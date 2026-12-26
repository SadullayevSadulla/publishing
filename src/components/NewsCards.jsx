import { t } from '../i18n/index.js';
import { Link } from 'react-router';
import { news } from '../data/news.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';

export default function NewsCards() {
  return (
    <div className="news">
      {news.slice(0, 3).map((n, i) => (
        <Reveal as={Link} key={n.id} to={`/yangilik/${n.id}`} delay={i * 70}>
          {n.image && <img src={n.image} alt="" loading="lazy" />}
          <span className="muted">{n.date}</span>
          <b>{n.title}</b>
          <span className="muted clip">{n.text[0]}</span>
          <span className="more">
            {t('Batafsil o‘qish')}
            <Icon name="arrow" />
          </span>
        </Reveal>
      ))}
    </div>
  );
}
