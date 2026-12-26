# Khwarezm Publication: React sayt

Vite, React, React Router va three.js.

## Tez ko‘rish
`dist/index.html` faylini ikki marta bosing. Internet ham, o‘rnatish ham kerak emas.

## Ishga tushirish
Node.js 22.12 yoki yangirog‘i kerak.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # tayyor sayt dist/ papkasiga yig‘iladi
```

Hostingga `dist/` papkasining ichidagi hamma narsani yuklang.

## Papkalar
| Joy | Nima |
|---|---|
| `src/pages/` | 10 ta sahifa va "Sahifa topilmadi" |
| `src/components/` | menyu, footer, kitob kartasi, savat, qidiruv, xizmatlar |
| `src/three/` | 3D kitoblar va Tarqatish xaritasi |
| `src/context/` | savat va xabarchalar holati |
| `src/data/` | kitoblar, mualliflar, avtoreferatlar, yangiliklar, aloqa |
| `src/styles.css` | hamma dizayn, ranglar fayl boshida |

## Nimani qayerda o‘zgartirish
- **Kitob, muallif, yangilik, avtoreferat:** publishing.uz ga qo‘shing, keyin `npm run sync` va `npm run build`. `src/data/*.json` ni qo‘lda tahrirlamang, sync ustidan yozadi.
- **Telefon, manzil, raqamlar:** `src/data/site.js`.
- **"330+ yillik tajriba":** eski saytdan olingan, `src/data/site.js` dagi `stats` da to‘g‘rilang.
- **Tarqatish xaritasidagi shaharlar:** hozircha taxminiy, `src/three/distributionMap.js` boshidagi `C` ro‘yxatida.
- **Asoschi rasmi:** `src/pages/About.jsx`.

## Tillar
Sayt o‘zbek, rus va ingliz tillarida. Yozuvlar `src/i18n/dict.js` da: `o‘zbekcha: [ruscha, inglizcha]`. Koddagi o‘zbekcha matnni o‘zgartirsangiz, lug‘atdagi kalitni ham o‘zgartiring. Eski saytda tarjimasi yo‘q nom va matnlar `scripts/overrides.mjs` da.

## Hali ulanmagan
Bular server (API) talab qiladi:
- kabinet va kirish
- kitob narxlari va to‘lov
- aloqa formasidan xabar yuborish (hozir matn tayyorlab, nusxa olishni taklif qiladi)
