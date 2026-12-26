import { t } from '../i18n/index.js';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findBook } from '../data/books.js';
import CartDrawer from '../components/CartDrawer.jsx';
import { useToast } from './ToastContext.jsx';

const KEY = 'kp-savat';
const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]').filter(findBook);
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const say = useToast();
  const [ids, setIds] = useState(load);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* brauzer xotirasi yopiq */
    }
  }, [ids]);
  const value = useMemo(
    () => ({
      items: ids.map(findBook),
      has: (id) => ids.includes(id),
      // savatda bo‘lsa, uni ochadi; bo‘lmasa, qo‘shadi
      add: (id) => {
        if (ids.includes(id)) return setOpen(true);
        setIds([...ids, id]);
        say(t('Savatga qo‘shildi'));
      },
      remove: (id) => setIds(ids.filter((x) => x !== id)),
      show: () => setOpen(true),
    }),
    [ids, say],
  );
  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </CartContext.Provider>
  );
}
