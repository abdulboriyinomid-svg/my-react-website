import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import AuthModal from './components/common/AuthModal';
import ToastContainer from './components/common/ToastContainer';

import HomePage from './pages/HomePage';
import LawsPage from './pages/LawsPage';
import LawDetailPage from './pages/LawDetailPage';
import ServicesPage from './pages/ServicesPage';
import CategoriesPage from './pages/CategoriesPage';
import CategoryDetailPage from './pages/CategoryDetailPage';
import ToolsPage from './pages/ToolsPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import FavoritesPage from './pages/FavoritesPage';
import SearchPage from './pages/SearchPage';

function NotFoundPage() {
  return (
    <div className="container section" style={{ textAlign: 'center', minHeight: '55vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 14 }}>
      <span className="badge badge-blue">404</span>
      <h1>Sahifa topilmadi</h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 460 }}>
        So‘ralgan sahifa mavjud emas yoki ko‘chirilgan. Bosh sahifaga qaytib kerakli bo‘limni tanlashingiz mumkin.
      </p>
      <Link to="/" className="btn btn-primary">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/laws" element={<LawsPage />} />
              <Route path="/laws/:id" element={<LawDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/categories/:slug" element={<CategoryDetailPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:id" element={<NewsDetailPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <AuthModal />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
