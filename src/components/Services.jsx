import { lang, t } from '../i18n/index.js';
import { Link } from 'react-router';
import { showcase as books, findBook } from '../data/books.js';
import merch from '../assets/merch.webp';
import DistributionMap from './DistributionMap.jsx';
import Icon from './Icon.jsx';
import Marquee from './Marquee.jsx';
import Reveal from './Reveal.jsx';

function Cell({ size, title, text, bg, fg, height, className = '', children }) {
  return (
    <Reveal
      as={Link}
      to="/nashr-xizmati"
      className={`cell ${size} ${className}`}
      style={{ minHeight: height, background: bg, color: fg }}
    >
      <span className="ch">
        <b>{title}</b>
        <span>{text}</span>
      </span>
      {children}
    </Reveal>
  );
}
// tahrir namunasi: [boshi, xato, to‘g‘risi, oxiri]
const LINES = {
  uz: [
    ['', 'malumotlari', 'ma’lumotlari', 'yig‘iladi'],
    ['Model', 'tuzishdan oldn', 'tuzishdan oldin', ''],
  ],
  ru: [
    ['Сначала собирают', 'даные', 'данные', ''],
    ['Перед', 'построеним', 'построением', 'модели'],
  ],
  en: [
    ['First the', 'dta', 'data', 'is collected'],
    ['Before', 'biulding', 'building', 'the model'],
  ],
}[lang];
const Line = ({ line: [before, wrong, right, after] }) => (
  <span>
    {before} <del>{wrong}</del> <ins>{right}</ins> {after}
  </span>
);
const Edited = () => (
  <span className="doc" aria-hidden="true">
    <Line line={LINES[0]} />
    <hr style={{ width: '92%' }} />
    <hr style={{ width: '78%' }} />
    <hr style={{ width: '85%' }} />
    <Line line={LINES[1]} />
    <hr style={{ width: '88%' }} />
    <hr style={{ width: '64%' }} />
  </span>
);
const Editor = () => (
  <span className="ed" aria-hidden="true">
    <span className="tb">
      {['pointer', 'frame', 'text', 'pen'].map((n) => (
        <i key={n}>
          <Icon name={n} size={18} />
        </i>
      ))}
    </span>
    <span className="ab">
      <img src={findBook(148).cover} alt="" />
      <i />
      <i />
      <i />
      <i />
      <em>600 × 806</em>
    </span>
    <span className="pn">
      <b>{t('Shrift')}</b>
      <span className="fnt">
        Aa <small>Onest</small>
      </span>
      <b>{t('Rang')}</b>
      <span className="sw">
        {['#2F4BFF', '#0B0F20', '#D6FB5A', '#8FA2FF'].map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </span>
    </span>
    <span className="cu">
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M4 3l15 7-6.5 2.200L10 19z" fill="#0B0F20" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <b>{t('Dizayner')}</b>
    </span>
  </span>
);
const notes = books.slice(0, 7).map((b) => (
  <span className="nt" key={b.id}>
    <img src={b.cover} alt="" />
    <span>
      <small>{t('Yangi kitob')}</small>
      {b.title.length > 44 ? `${b.title.slice(0, 40).trim()}…` : b.title}
    </span>
  </span>
));

export default function Services() {
  return (
    <>
      <div className="bn">
        <Cell
          size="c4"
          title={t('Nashr qilish')}
          text={t('Qo‘lyozmangizdan tayyor kitobgacha professional darajada yordam beramiz.')}
          bg="var(--ice)"
          height={540}
        >
          <span className="fan" aria-hidden="true">
            {[144, 148, 146, 149, 145].map((id) => (
              <img key={id} src={findBook(id).cover} alt="" />
            ))}
          </span>
        </Cell>
        <Cell
          size="c2"
          title={t('Tahrirlash')}
          text={t('Matningiz ilmiy, tilshunoslik va uslubiy tahrirdan o‘tadi.')}
          bg="var(--soft)"
          height={540}
        >
          <Edited />
        </Cell>
        <Cell
          size="c3"
          title={t('Dizayn')}
          text={t('Zamonaviy va sifatli sahifa dizayni hamda muqova tayyorlaymiz.')}
          bg="var(--lime)"
          height={560}
        >
          <Editor />
        </Cell>
        <Cell
          size="c3"
          className="mg"
          title={t('Buyumlarga rasm tushirish')}
          text={t(
            'Chashka, futbolka, ruchka va boshqa buyumlarga logotip, rasm yoki istalgan dizaynni sifatli bosib beramiz.',
          )}
          bg="var(--blue)"
          fg="#fff"
          height={560}
        >
          <img src={merch} alt={t('Logotipli chashka, daftar va ruchka')} className="mr" />
        </Cell>
        <Cell
          size="c6"
          className="nw"
          title={t('So‘nggi yangiliklar')}
          text={t('Yangi kitoblar, nashriyot yangiliklari, tadbirlar va muhim e’lonlardan doimo xabardor bo‘ling.')}
          bg="var(--mist)"
          height={330}
        >
          <span className="ns">
            <Marquee>{notes}</Marquee>
            <Marquee reverse>{notes}</Marquee>
          </span>
        </Cell>
      </div>
      <DistributionMap />
    </>
  );
}
