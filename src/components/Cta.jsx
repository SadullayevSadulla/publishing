import { t } from '../i18n/index.js';
import { Link } from 'react-router';
import Marquee, { Covers } from './Marquee.jsx';

const base = {
  title: t('Sizda biror-bir g‘oya bormi?'),
  text: t('Agar biz bilan g‘oyangizni bo‘lishmoqchi bo‘lsangiz, iltimos, bizga xabar yuboring!'),
  button: t('Bog‘lanish'),
};

export default function Cta(props) {
  const { title, text, button } = { ...base, ...props };
  return (
    <section style={{ padding: '0 12px' }}>
      <div className="cta">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn white" to="/aloqa">
          {button}
        </Link>
        <Marquee>
          <Covers />
        </Marquee>
      </div>
    </section>
  );
}
