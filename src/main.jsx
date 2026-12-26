import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createHashRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Book from './pages/Book.jsx';
import Authors from './pages/Authors.jsx';
import Services from './pages/Services.jsx';
import Refs from './pages/Refs.jsx';
import News from './pages/News.jsx';
import Article from './pages/Article.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import './styles.css';
import './theme.css';

const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/kitoblar', element: <Catalog /> },
      { path: '/kitob/:id', element: <Book /> },
      { path: '/mualliflar', element: <Authors /> },
      { path: '/nashr-xizmati', element: <Services /> },
      { path: '/avtoreferatlar', element: <Refs /> },
      { path: '/yangiliklar', element: <News /> },
      { path: '/yangilik/:id', element: <Article /> },
      { path: '/biz-haqimizda', element: <About /> },
      { path: '/aloqa', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
