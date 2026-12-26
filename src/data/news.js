import data from './news.json';
import { lang } from '../i18n/index.js';

const files = import.meta.glob('../assets/news/*.webp', { eager: true, import: 'default' });
const uz = (iso) => iso.split('-').reverse().join('.');

export const news = data.map(({ tr, ...n }) => ({
  ...n,
  title: tr[lang]?.title || n.title,
  text: tr[lang]?.text.length ? tr[lang].text : n.text,
  date: uz(n.date),
  image: files[`../assets/news/${n.id}.webp`],
}));
export const findNews = (id) => news.find((n) => n.id === Number(id));
