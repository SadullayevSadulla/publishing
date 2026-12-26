// publishing.uz dagi matnlarni bir xil ko‘rinishga keltirish: KATTA HARFLAR, aralash alifbo, tutuq belgilari

// lotin so‘z ichiga adashib yozilgan kirill harflari (ko‘rinishi bir xil) va aksincha
const CYR = 'АВЕЅІЈКМНОРСТХаеѕіјорсхуК';
const LAT = 'ABESIJKMHOPCTXaesijopcxyK';
const toLat = (s) => s.replace(/[\u0400-\u04ff]/g, (c) => LAT[CYR.indexOf(c)] || c);
const toCyr = (s) => s.replace(/[A-Za-z]/g, (c) => CYR[LAT.indexOf(c)] || c);
const count = (s, re) => (s.match(re) || []).length;

export function clean(s = '') {
  s = s
    .replace(/\p{Extended_Pictographic}\uFE0F?/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/å/g, 'e')
    .replace(/Å/g, 'E')
    .replace(/([ОоО])(?=['`’‘ʻʼ][A-Za-z])/g, toLat)
    .replace(/(\p{Lu}{4,})(\p{Ll}{4,})/gu, '$1 $2')
    .replace(/([OoGg])['`’‘ʻʼ]/g, '$1‘')
    .replace(/(\p{L})['`‘ʻʼ](?=\p{L})/gu, (m, c) => (/[OoGg]/.test(c) ? m : `${c}’`))
    .replace(/"([^"]*)"/g, '“$1”')
    .replace(/([,:;])(?=\p{L})/gu, '$1 ')
    .replace(/\s+([,;:.)])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/(\p{Ll}|\p{Lu}{2,})\(/gu, '$1 (');
  const latin = count(s, /[A-Za-z]/g) >= count(s, /[\u0400-\u04ff]/g);
  return s.replace(/[\p{L}‘’]+/gu, (w) => {
    if (latin) {
      const x = toLat(w);
      return /[\u0400-\u04ff]/.test(x) ? w : x;
    }
    return /[\u0400-\u04ff]/.test(w) ? toCyr(w) : w;
  });
}

const KEEP = new Set(
  'DSSAT APSIM MS ID SSRDA PYTHON:Python EXCEL:Excel СНГ PhD I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(
    ' ',
  ),
);
const FIXED = new Map([...KEEP].map((k) => (k.includes(':') ? k.split(':') : [k, k])));
// shu bilan boshlanadigan so‘zlar bosh harf bilan yoziladi
const NAMES =
  /^(xorazm|xiva|urganch|buxoro|samarqand|namangan|andijon|jizzax|qashqadaryo|surxondaryo|qoraqalpog‘iston|o‘zbekiston|turkiston|yaponiya|zarafshon|oqchadaryo|orolbo‘yi|manguberdi|jaloliddin|beruniy|navoiy|ogahiy|munis(?!l)|avloniy|niyoziy|rustamova|asqarova|xolmirzayev|xonaxarobiy|mutrib|matjon|afrig‘iylar|kaup|korteveg|gordon|sattarova|dilfuza|dilshodbekovna|lumbricidae|opisthopora|узбекистан|каракалпакстан|зарафшан|хоразм)/;
const PHRASES = [
  'Alisher Navoiy',
  'Amir Haydar',
  'Amir Said Olimxon',
  'Hamid Olimjon',
  'Hofiz Xorazmiy',
  'Tog‘ay Murod',
  'Omon Matjon',
  'Erkin Samandar',
  'Z.Mirzo',
  'O‘rta Osiyo',
  'Orol bo‘yi',
  'Abu Rayhon Beruniy',
  'Sulton Jaloliddin',
  'Buyuk ipak yo‘li',
  'Shukur Xolmirzayev',
  'Kaup-Bousinesq',
  'Korteveg-de Friz',
  'sinus-Gordon',
  'fermionli Fok',
  'Ma’mun universiteti',
  'Urganch davlat',
];
const cap = (s) => s.replace(/\p{L}/u, (c) => c.toUpperCase());
const isCaps = (w) => {
  const x = w.replace(/S[h]|C[h]|Y[e]/g, (m) => m.toUpperCase());
  return x === x.toUpperCase() && x !== x.toLowerCase();
};

export function title(raw) {
  let s = clean(raw);
  s = s.replace(/[\p{L}\d]+(?:[‘’][\p{L}\d]*)*/gu, (w, i) => {
    if (FIXED.has(w)) return FIXED.get(w);
    if (!isCaps(w)) return w;
    // A.Avloniy kabi ismlarning bosh harfi
    if (w.length === 1 && s[i + 1] === '.') return w;
    if (/\d/.test(w) && w.length < 4) return w;
    const x = w.toLowerCase();
    return NAMES.test(x) ? cap(x) : x;
  });
  s = s.replace(/sinusgordon/gi, 'sinus-Gordon');
  for (const p of PHRASES) s = s.replace(new RegExp(p.replace('.', '\\.'), 'gi'), p);
  s = s.replace(/(\p{Lu}\.)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase()); // G.asqarova
  s = s.replace(/^([“(]?)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
  s = s.replace(/(\p{Ll}\. |“)(\p{Ll})/gu, (m, a, b, i) =>
    /(mil|avv)\. $/.test(s.slice(0, i + a.length)) ? m : a + b.toUpperCase(),
  );
  if (count(s, /“/g) > count(s, /”/g)) s += '”';
  if (count(s, /”/g) > count(s, /“/g)) s = s.replace(/”$/, '');
  return s;
}

export const person = (raw) =>
  clean(raw)
    .replace(/\.(?=\p{L}{2})/gu, '. ')
    .replace(/[\p{L}‘’]+/gu, (w) => (w.length > 1 && isCaps(w) ? cap(w.toLowerCase()) : w))
    .replace(/(?<=\S )(Qizi|O‘g‘li)(?=\s|$)/g, (m) => m.toLowerCase())
    .replace('Mualliflar Jamoasi', 'Mualliflar jamoasi')
    .replace('Urganch Davlat Pedagogika Instituti', 'Urganch davlat pedagogika instituti')
    .replace('Universiteti', 'universiteti');

// ruscha va inglizcha matn uchun: faqat bo‘shliq va emoji
export const tidy = (s = '') =>
  s
    .replace(/\p{Extended_Pictographic}\uFE0F?/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" };
// HTML matndan oddiy xatboshilar ro‘yxati
export const paragraphs = (html = '', fix = clean) =>
  (html || '')
    .replace(/<br\s*\/?>|<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#?\w+);/g, (m, e) => ENT[e] ?? m)
    .split('\n')
    .map(fix)
    .filter(Boolean);
