// publishing.uz dagi ochiq ma’lumotlarni loyihaga ko‘chiradi: npm run sync
import { mkdir, readdir, rm, writeFile, access } from 'node:fs/promises';
import sharp from 'sharp';
import { bookTexts, bookTitles, newsTexts, newsTitles } from './overrides.mjs';
import { clean, paragraphs, person, tidy, title } from './text.mjs';

const API = 'https://api.publishing.uz/api';
const src = new URL('../src/', import.meta.url);

async function get(path) {
  const r = await fetch(`${API}/${path}`, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.json();
}
async function all(path) {
  const out = [];
  for (let page = 1, more = true; more; page++) {
    const { data, meta } = await get(`${path}?limit=100&page=${page}`);
    out.push(...data);
    more = meta?.hasNextPage;
  }
  if (!out.length) throw new Error(`${path}: ro‘yxat bo‘sh keldi, hech narsa o‘zgartirilmadi`);
  return out;
}

// rasmlar: bir vaqtda 6 tadan, borlari qayta yuklanmaydi. Nomi: <id>.webp
async function images(dir, jobs, resize) {
  const base = new URL(`assets/${dir}/`, src);
  await mkdir(base, { recursive: true });
  const queue = [...jobs];
  const failed = [];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let j; (j = queue.shift());) {
        const file = new URL(`${j.id}.webp`, base);
        if (
          await access(file).then(
            () => true,
            () => false,
          )
        )
          continue;
        try {
          const r = await fetch(j.url, { signal: AbortSignal.timeout(60000) });
          if (!r.ok) throw new Error(r.status);
          const img = sharp(Buffer.from(await r.arrayBuffer())).rotate();
          const { width, height } = await img.metadata();
          // ochilgan muqova (orqa + old) bo‘lsa, faqat old tomoni, ya’ni o‘ng yarmi olinadi
          const position = dir === 'covers' && width > height ? 'right' : resize.position || 'centre';
          const buf = await img
            .resize({ ...resize, position })
            .webp({ quality: 80 })
            .toBuffer();
          await writeFile(file, buf);
        } catch (e) {
          failed.push(`${dir}/${j.id}: ${e.message}`);
        }
      }
    }),
  );
  const ids = new Set(jobs.map((j) => `${j.id}.webp`));
  for (const f of await readdir(base)) if (f.endsWith('.webp') && !ids.has(f)) await rm(new URL(f, base));
  return failed;
}
const save = (name, data) => writeFile(new URL(`data/${name}.json`, src), `${JSON.stringify(data, null, 2)}\n`);

const [cats, products, people, posts, abstracts] = await Promise.all(
  ['categories/public', 'products/public', 'authors/public', 'news/public', 'abstracts/public'].map(all),
);

// tarjimalar: { ru: { title?, text }, en: {...} }. Tarjima qilinmagan nom yozilmaydi, asl nomi ko‘rsatiladi
const translate = (x, titles, texts) =>
  Object.fromEntries(
    ['Ru', 'En'].map((L) => {
      const l = L.toLowerCase();
      const own = x[`title${L}`] !== x.titleUz ? tidy(x[`title${L}`]) : undefined;
      return [l, { title: titles[x.id]?.[l] ?? own, text: texts[x.id]?.[l] ?? paragraphs(x[`desc${L}`], tidy) }];
    }),
  );
const LANG = { "o'zbek": 'O‘zbek' };
const lang = (s) => {
  const l = clean(s)
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean)
    .join(', ');
  return LANG[l] || l.replace(/^./u, (c) => c.toUpperCase());
};
const books = products.map((p) => ({
  id: p.id,
  title: title(p.titleUz),
  kind: clean(p.category.titleUz),
  pages: p.pages,
  author: person(p.author?.fullName || 'Mualliflar jamoasi'),
  isbn: /\d/.test(p.isbn || '') ? clean(p.isbn) : '',
  lang: lang(p.lang),
  rating: Number(p.rating),
  price: p.price,
  description: paragraphs(p.descUz),
  tr: translate(p, bookTitles, bookTexts),
  pdf: p.file?.file?.url || null,
}));

// bir xil ismli yozuvlar bitta muallif bo‘ladi
const authors = new Map();
for (const a of people) {
  const name = person(a.fullName);
  const photo = /jamoasi|instituti|universiteti/.test(name) ? null : a.avatar?.file?.url;
  const work = clean(a.specializationUz || '');
  const old = authors.get(name) || { id: a.id, name, work: '', url: null };
  authors.set(name, {
    ...old,
    work: old.work || (work.length < 80 ? work : ''),
    ...(!old.url && photo ? { id: a.id, url: photo } : {}),
  });
}
const authorList = [...authors.values()].map((a) => ({ ...a, count: books.filter((b) => b.author === a.name).length }));

const news = posts
  .map((n) => ({
    id: n.id,
    date: n.date.slice(0, 10),
    title: title(n.titleUz),
    text: paragraphs(n.descUz),
    tr: translate(n, newsTitles, newsTexts),
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.id - b.id);
const refs = abstracts.map((a) => ({
  id: a.id,
  title: title(a.theme),
  author: person(a.author),
  pdf: a.file?.file?.url || null,
}));

const failed = (
  await Promise.all([
    images(
      'covers',
      products.filter((p) => p.previewImage).map((p) => ({ id: p.id, url: p.previewImage.file.url })),
      { width: 600, height: 806, fit: 'cover' },
    ),
    images(
      'authors',
      authorList.filter((a) => a.url),
      { width: 480, height: 480, fit: 'cover', position: 'top' },
    ),
    images(
      'news',
      posts.filter((n) => n.images[0]).map((n) => ({ id: n.id, url: n.images[0].file.url })),
      { width: 1400, withoutEnlargement: true },
    ),
  ])
).flat();

// 3D sahnalar uchun: eng yangi 8 kitob (146 jarayon sahnasida doim kerak)
const showcase = books.slice(0, 8).map((b) => b.id);
if (!showcase.includes(146) && books.some((b) => b.id === 146)) showcase[7] = 146;
await save('books', { kinds: cats.map((c) => clean(c.titleUz)), showcase, books });
await save(
  'authors',
  authorList.map(({ url, ...a }) => a),
);
await save('news', news);
await save('refs', refs);
console.log(`${books.length} kitob, ${authorList.length} muallif, ${news.length} yangilik, ${refs.length} avtoreferat`);
if (failed.length) {
  console.error('Yuklanmagan rasmlar:\n' + failed.join('\n'));
  process.exitCode = 1;
}
