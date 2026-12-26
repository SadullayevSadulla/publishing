import { plural, t } from '../i18n/index.js';
import { Link } from 'react-router';
import { authors } from '../data/authors.js';
import { useState } from 'react';
import { normalize } from '../hooks/normalize.js';
import { useTitle } from '../hooks/useTitle.js';
import Cta from '../components/Cta.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import SearchBox from '../components/SearchBox.jsx';
import Reveal from '../components/Reveal.jsx';

const colors = ['#DFE7FF', '#EDF0FA', '#E9FBAE', '#CBD6FF', '#F4F5F9', '#E8EBF4', '#D6FB5A'];

export default function Authors() {
  useTitle(t('Mualliflar'));
  const [q, setQ] = useState('');
  const list = authors.filter((a) => normalize(`${a.name} ${a.work}`).includes(normalize(q)));
  return (
    <>
      <PageHero title={t('Mualliflar')}>
        <SearchBox value={q} onChange={setQ} placeholder={t('Muallif ismi...')} />
      </PageHero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div className="auth">
          {list.map((a, i) => (
            <Reveal
              as={Link}
              key={a.id}
              to={`/kitoblar?q=${encodeURIComponent(a.name)}`}
              delay={(i % 4) * 70}
              style={{ background: colors[i % colors.length] }}
            >
              <span className="a1">
                {a.photo ? (
                  <img src={a.photo} alt="" loading="lazy" width="480" height="480" />
                ) : (
                  <i aria-hidden="true">{a.initials}</i>
                )}
                <Icon name="arrow" />
              </span>
              <span>
                <b>{a.name}</b>
                {[a.work, a.count > 0 && plural(a.count, 'kitob')].filter(Boolean).join(', ')}
              </span>
            </Reveal>
          ))}
          {!list.length && (
            <div className="empty">
              <b>{t('Hech narsa topilmadi')}</b>
              <p className="muted">{t('Boshqa ismni sinab ko‘ring.')}</p>
            </div>
          )}
        </div>
      </section>
      <Cta />
    </>
  );
}
