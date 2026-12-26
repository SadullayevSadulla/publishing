import { t } from '../i18n/index.js';
import { useState } from 'react';
import { contacts } from '../data/site.js';
import { useCopy } from '../hooks/useCopy.js';
import { useTitle } from '../hooks/useTitle.js';
import PageHero from '../components/PageHero.jsx';
import mark from '../assets/n2.svg';

const empty = { name: '', phone: '', email: '', text: '' };

export default function Contact() {
  useTitle(t('Aloqa'));
  const copy = useCopy();
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState('');
  const field = (key) => ({
    value: form[key],
    onChange: (e) => {
      setForm({ ...form, [key]: e.target.value });
      setMessage('');
    },
  });
  // Server tayyor bo‘lganda shu yerda fetch('/api/xabar', { method: 'POST', ... }) chaqiring
  const submit = (e) => {
    e.preventDefault();
    setMessage(
      [form.text, '', form.name, form.phone && `${t('Telefon')}: ${form.phone}`, form.email && `Email: ${form.email}`]
        .filter((x) => x === '' || x)
        .join('\n'),
    );
  };
  return (
    <>
      <PageHero title={t('Aloqa')} lead={t('Biz bilan bog‘laning, savollaringizga javob beramiz')} />
      <section className="wrap cont">
        <div>
          <div className="ci">
            <small>{t('Manzil')}</small>
            <b>{contacts.address}</b>
          </div>
          <div className="ci">
            <small>{t('Telefon')}</small>
            <b>
              <a href={`tel:${contacts.phone.replace(/ /g, '')}`}>{contacts.phone}</a>
            </b>
          </div>
          <div className="ci">
            <small>Email</small>
            <b>
              <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
            </b>
          </div>
          <div className="ci">
            <small>{t('Ijtimoiy tarmoqlar')}</small>
            <b>
              <a href={contacts.telegram} target="_blank" rel="noopener">
                Telegram
              </a>
              ,{' '}
              <a href={contacts.instagram} target="_blank" rel="noopener">
                Instagram
              </a>
            </b>
          </div>
          <div className="brand">
            <img src={mark} alt="" />
          </div>
        </div>
        <form className="form" onSubmit={submit}>
          <label>
            {t('Ism va familiya')}
            <input name="name" autoComplete="name" required {...field('name')} />
          </label>
          <label>
            {t('Telefon')}
            <input name="phone" type="tel" autoComplete="tel" placeholder="+998 90 123 45 67" {...field('phone')} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" {...field('email')} />
          </label>
          <label>
            {t('Xabar')}
            <textarea name="text" rows="6" required {...field('text')} />
          </label>
          <button className="btn blue">{t('Xabarni yuborish')}</button>
          {message && (
            <div className="out" role="status">
              <b>{t('Xabar tayyor, lekin hali yuborilmadi')}</b>
              <p className="muted">{t('Nusxa oling va Telegramda nashriyotga yuboring.')}</p>
              <pre>{message}</pre>
              <div>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => copy(message, t('Xabar nusxalandi. Telegramga joylang.'))}
                >
                  {t('Nusxa olish')}
                </button>
                <a className="btn sm blue" href={contacts.telegram} target="_blank" rel="noopener">
                  {t('Telegramni ochish')}
                </a>
              </div>
            </div>
          )}
        </form>
      </section>
    </>
  );
}
