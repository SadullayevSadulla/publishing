import dict from './dict.js';

export const LANGS = [
  ['uz', 'O‘z', 'O‘zbekcha'],
  ['ru', 'Ру', 'Русский'],
  ['en', 'En', 'English'],
];
const KEY = 'kp-til';
const saved = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
export const lang = LANGS.some(([code]) => code === saved()) ? saved() : 'uz';
document.documentElement.lang = lang;

// matnlar sahifa ochilishida bir marta tanlanadi, shuning uchun til almashganda sahifa yangilanadi
export function setLang(code) {
  if (code === lang) return;
  try {
    localStorage.setItem(KEY, code);
  } catch {
    return;
  }
  window.location.reload();
}

const col = { ru: 0, en: 1 }[lang];
// kalit: o‘zbekcha matnning o‘zi. t('{n} sahifa', { n: 5 })
export const t = (text, vars = {}) =>
  ((col === undefined ? null : dict[text]?.[col]) ?? text).replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);

const rules = new Intl.PluralRules(lang === 'uz' ? 'en' : lang);
const FORMS = {
  kitob: { ru: ['книга', 'книги', 'книг'], en: ['book', 'books'] },
  avtoreferat: { ru: ['автореферат', 'автореферата', 'авторефератов'], en: ['abstract', 'abstracts'] },
  sahifa: { ru: ['страница', 'страницы', 'страниц'], en: ['page', 'pages'] },
};
// son va ot: 1 книга, 3 книги, 5 книг
export function plural(n, word) {
  if (lang === 'uz') return `${n} ${word}`;
  const forms = FORMS[word][lang];
  const i = { one: 0, few: 1 }[rules.select(n)] ?? forms.length - 1;
  return `${n} ${forms[lang === 'en' ? Math.min(i, 1) : i]}`;
}
