import { t } from '../i18n/index.js';
import { useTitle } from '../hooks/useTitle.js';
import Marquee, { Covers } from '../components/Marquee.jsx';
import PageHero from '../components/PageHero.jsx';
import mark from '../assets/n1.svg';

export default function About() {
  useTitle(t('Biz haqimizda'));
  return (
    <>
      <PageHero title={t('Biz haqimizda')} />
      <div className="wall">
        <Marquee>
          <Covers />
        </Marquee>
        <Marquee reverse>
          <Covers />
        </Marquee>
      </div>
      <section className="wrap sec founder">
        <div>
          {/* Asoschining rasmi tayyor bo‘lsa, shu <img> o‘rniga qo‘ying */}
          <div className="ph">
            <img src={mark} alt="" />
          </div>
          <h2>Otaxon Allanazarov</h2>
          <p className="muted">{t('Khwarezm Publication kompaniyasi asoschisi')}</p>
        </div>
        <div>
          <p className="q">
            {t('Kitob — insoniyat xotirasini avloddan avlodga olib o‘tadigan eng ishonchli ko‘prikdir.')}
          </p>
          <p>
            {t(
              'Har bir buyuk g‘oya o‘qilgan sahifadan, har bir katta o‘zgarish esa bilimdan boshlanadi. Khwarezm Publication muallifning fikrini mukammal nashrga aylantirib, kitobxon qalbiga yetkazadi. Biz darslik, monografiya, o‘quv qo‘llanma, ilmiy va badiiy asarlarni professional tahrir, zamonaviy dizayn hamda sifatli bosma bilan tayyorlaymiz. Har bir sahifada aniqlik, har bir muqovada nafislik, har bir nashrda ishonch mujassam. Chunki yozilgan fikr vaqt chegarasidan o‘tadi, sifatli chop etilgan kitob esa abadiyatga qoladi. Khwarezm Publication — g‘oyadan kitobgacha, kitobdan kelajak sari ishonchli hamrohingiz. Biz bilan har bir qo‘lyozma qadriyatga, har bir ilmiy izlanish esa kelajak avlodlar uchun bebaho ma’naviy merosga aylanadi.',
            )}
          </p>
          <p>
            {t(
              'Biz uchun nashriyot — shunchaki kitob chop etiladigan maskan emas. Bu yerda har bir g‘oya o‘z shaklini topadi, har bir muallif mehnati munosib qadrlanadi. Qo‘lyozmadan tayyor kitobgacha bo‘lgan har bir jarayonga mas’uliyat bilan yondashamiz. Zamonaviy nashriyot talablari va milliy qadriyatlarni uyg‘unlashtirib, mazmun va dizaynning mukammal birligini yaratamiz. Chunki yaxshi kitob nafaqat o‘qiladi — u insonni fikrlashga, izlanishga va yangilik yaratishga undaydi. Ilmiy asarlar orqali bilimni, badiiy asarlar orqali tuyg‘ularni, darslik va o‘quv qo‘llanmalar orqali esa kelajak avlod salohiyatini yuksaltirishga xizmat qilamiz. Khwarezm Publication — fikrga shakl, bilimga umr, merosga kelajak bag‘ishlaydi.',
            )}
          </p>
        </div>
      </section>
    </>
  );
}
