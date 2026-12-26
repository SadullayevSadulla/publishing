import { t } from '../i18n/index.js';
import { useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { heroSlides } from '../data/site.js';

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// bosh sahifa tepasidagi slaydlar, matni src/data/site.js da
export default function HeroSwiper() {
  const [swiper, setSwiper] = useState(null);
  const [current, setCurrent] = useState(0);
  return (
    <div className="hs hl" role="region" aria-roledescription={t('karusel')} aria-label={t('Asosiy yo‘nalishlar')}>
      <Swiper
        modules={[EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        grabCursor
        speed={calm ? 0 : 450}
        onSwiper={setSwiper}
        onSlideChange={(s) => setCurrent(s.activeIndex)}
      >
        {heroSlides.map(({ title, lead, links }, i) => {
          const Title = i ? 'h2' : 'h1';
          return (
            <SwiperSlide key={title} inert={i !== current}>
              <Title className="h1 xl">{title}</Title>
              <p className="lead">{lead}</p>
              <div className="acts">
                {links.map(([to, label], j) => (
                  <Link key={to} className={j ? 'btn ghost' : 'btn lime'} to={to}>
                    {label}
                  </Link>
                ))}
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div className="hn">
        {heroSlides.map(({ tab }, i) => (
          <button key={tab} type="button" aria-current={i === current || undefined} onClick={() => swiper?.slideTo(i)}>
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
