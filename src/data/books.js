import data from './books.json';
import { lang, t } from '../i18n/index.js';

// ma’lumot publishing.uz dan olinadi: npm run sync
const files = import.meta.glob('../assets/covers/*.webp', { eager: true, import: 'default' });

export const KINDS = data.kinds;
export const books = data.books.map(({ tr, ...b }) => ({
  ...b,
  title: tr[lang]?.title || b.title,
  description: tr[lang]?.text.length ? tr[lang].text : b.description,
  author: t(b.author),
  cover: files[`../assets/covers/${b.id}.webp`],
}));
export const findBook = (id) => books.find((b) => b.id === Number(id));
// bosh sahifa va 3D sahnalardagi kitoblar
export const showcase = data.showcase.map(findBook);
