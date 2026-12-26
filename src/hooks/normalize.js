// qidiruv uchun: kichik harf, tutuq belgilarisiz
export const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[‘’'`ʻʼ“”"]/g, '');
