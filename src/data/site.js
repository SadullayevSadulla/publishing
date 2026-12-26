import { lang, t } from '../i18n/index.js';
export const contacts = {
  email: 'info@khwarezm.uz',
  phone: '+998 90 431 12 00',
  telegram: 'https://t.me/khwarezm_publication',
  instagram: 'https://instagram.com/PUBLICATION.uz',
  address: t('Xorazm viloyati, Urganch shahri, Marifatchilar ko‘chasi 27-uy'),
};
// internet bo‘lmaganda ko‘rinadigan kurs
export const rates = [
  ['$', '12106.23', '+41.35'],
  ['€', '12942.77', '+56.27'],
  ['₽', '147.60', '+1.73'],
];
const MONTHS = 'yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' ');
const DAYS = 'yakshanba dushanba seshanba chorshanba payshanba juma shanba'.split(' ');
const time = (d) => d.toTimeString().slice(0, 5);
const date = (d) =>
  lang !== 'uz'
    ? d.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : `${d.getDate()}-${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${DAYS[d.getDay()]}`;
// 25-dekabr 2026, juma 17:27
export const today = (d) => `${date(d)} ${time(d)}`;
export const menu = [
  ['/', t('Bosh sahifa')],
  ['/kitoblar', t('Kitoblar')],
  ['/mualliflar', t('Mualliflar')],
  ['/nashr-xizmati', t('Nashr xizmati')],
  ['/avtoreferatlar', t('Avtoreferatlar')],
  ['/yangiliklar', t('Yangiliklar')],
  ['/biz-haqimizda', t('Biz haqimizda')],
  ['/aloqa', t('Aloqa')],
];
// DIQQAT: 330 raqamini tekshirib, to‘g‘risini yozing
export const stats = [
  [420, t('Nashr etilgan kitoblar')],
  [60, t('Hamkor mualliflar')],
  [500, t('Mamnun o‘quvchilar')],
  [330, t('Yillik tajriba va ishonch')],
];
export const steps = [
  [t('Murojaat'), t('Siz biz bilan bog‘lanasiz va qo‘lyozmangizni yuborasiz.')],
  [t('Tahrirlash'), t('Matningiz mutaxassislar tomonidan tahrir qilinadi.')],
  [t('Dizayn'), t('Muqova va sahifa dizayni tayyorlanadi.')],
  [t('Nashr'), t('Kitobingiz nashrga tayyorlanadi va chop etiladi.')],
  [t('Tarqatish'), t('Kitobingiz do‘konlar va onlayn platformalarga yetkaziladi.')],
];
// bosh sahifa tepasidagi slaydlar: birinchi tugma sariq-yashil, ikkinchisi hoshiyali
export const heroSlides = [
  {
    tab: t('Nashriyot'),
    title: 'Khwarezm Publication',
    lead: t(
      'Ilm-fan rivoji va nashriyot sohasida Xorazmdagi eng ilg‘or qadamlar. Ilmiy tadqiqotlar, kitoblar va maqolalaringizni xalqaro standartlar asosida chop eting.',
    ),
    links: [
      ['/kitoblar', t('Kitoblarni ko‘rish')],
      ['/nashr-xizmati', t('Nashr uchun murojaat')],
    ],
  },
  {
    tab: t('Kitob nashr etish'),
    title: t('Kitob nashr etish'),
    lead: t(
      'Qo‘lyozmadan tayyor kitobgacha: tahrirlash, dizayn, nashr va tarqatish bosqichlarining barchasida sizga yordam beramiz.',
    ),
    links: [
      ['/nashr-xizmati', t('Xizmatlar bilan tanishish')],
      ['/aloqa', t('Bog‘lanish')],
    ],
  },
  {
    tab: t('Yangi kitoblar'),
    title: t('Yangi kitoblar'),
    lead: t(
      'Darsliklar, monografiyalar, o‘quv qo‘llanmalar va konferensiya to‘plamlari. Kerakli kitobni katalogdan toping.',
    ),
    links: [
      ['/kitoblar', t('Katalogni ochish')],
      ['/mualliflar', t('Mualliflar')],
    ],
  },
  {
    tab: t('Avtoreferatlar'),
    title: t('Avtoreferatlar'),
    lead: t('Ilmiy ishlar avtoreferatlarini mavzu yoki muallif bo‘yicha qidiring, ko‘ring va yuklab oling.'),
    links: [
      ['/avtoreferatlar', t('Avtoreferatlarni ko‘rish')],
      ['/yangiliklar', t('Yangiliklar')],
    ],
  },
];
