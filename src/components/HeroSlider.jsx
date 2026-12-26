import { t } from '../i18n/index.js';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { books } from '../data/books.js';
import { heroSlides } from '../data/site.js';

const slides = [...books].sort((a, b) => b.id - a.id).slice(0, 8);
const main = heroSlides[0];

// bosh sahifa: chapda doimiy matn, o‘ngda kitoblar ketma-ket chapdan o‘ngga uzluksiz o‘tib turadi
export default function HeroSlider() {
  return (
    <div className="hsl" role="region" aria-label={t('Yangi kitoblar')}>
      <div className="wrap hsl-in">
        <div className="hsl-t">
          <span className="hsl-k">{t('Yangi kitoblar')}</span>
          <h1 className="hsl-h xl">{main.title}</h1>
          <p className="hsl-a">{main.lead}</p>
          <div className="acts">
            {main.links.map(([to, label], j) => (
              <Link key={to} className={j ? 'btn ghost' : 'btn lime'} to={to}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <Swiper
          className="hsl-s"
          modules={[Autoplay, EffectCoverflow, Pagination]}
          effect="coverflow"
          coverflowEffect={{ rotate: 38, stretch: 0, depth: 220, modifier: 1, slideShadows: false }}
          centeredSlides
          slidesPerView="auto"
          loop
          grabCursor
          speed={800}
          autoplay={{ delay: 2600, reverseDirection: true, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
        >
          {slides.map((b) => (
            <SwiperSlide key={b.id}>
              <Link to={`/kitob/${b.id}`} aria-label={b.title}>
                <img src={b.cover} alt="" draggable="false" />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
