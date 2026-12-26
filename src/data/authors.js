import data from './authors.json';
import { t } from '../i18n/index.js';

const files = import.meta.glob('../assets/authors/*.webp', { eager: true, import: 'default' });
const initials = (name) =>
  name
    .split(/[\s.]+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export const authors = data.map((a) => ({
  ...a,
  name: t(a.name),
  work: t(a.work),
  initials: initials(t(a.name)),
  photo: files[`../assets/authors/${a.id}.webp`],
}));
