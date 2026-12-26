import { Outlet, ScrollRestoration } from 'react-router';
import { ToastProvider } from './context/ToastContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

export default function Layout() {
  return (
    <ToastProvider>
      <CartProvider>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration getKey={(l) => l.key} />
      </CartProvider>
    </ToastProvider>
  );
}
