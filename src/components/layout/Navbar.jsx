import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Bookmark,
  Menu,
  Moon,
  Sun,
  User,
  LogOut,
  X,
  Search,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import UzbekistanFlag from '../common/UzbekistanFlag';

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    lang,
    setLang,
    t,
    favoriteLaws,
    bookmarks,
    user,
    logoutUser,
    openAuthModal,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);

  const savedCount = favoriteLaws.length + bookmarks.length;

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/laws', label: t.nav.laws },
    { to: '/services', label: t.nav.services },
    { to: '/categories', label: t.nav.categories },
    { to: '/tools', label: t.nav.tools },
    { to: '/news', label: t.nav.news },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <UzbekistanFlag width={34} height={20} />
          <span>
            My<span className="accent">Uzbekistan</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Asosiy navigatsiya">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/search" className="btn-icon hide-mobile" title="Qidiruv" aria-label="Qidiruv">
            <Search size={18} />
          </Link>

          <Link
            to="/favorites"
            className="btn-icon"
            title={t.nav.favorites}
            aria-label={t.nav.favorites}
            style={{ position: 'relative' }}
          >
            <Bookmark size={18} />
            {savedCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -5,
                  right: -5,
                  background: 'var(--brand-primary)',
                  color: '#fff',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  minWidth: 18,
                  height: 18,
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                {savedCount}
              </span>
            )}
          </Link>

          <div className="lang-switcher hide-mobile" role="group" aria-label="Til tanlash">
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-icon"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Tungi rejim' : 'Kunduzgi rejim'}
            aria-label="Mavzuni almashtirish"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {user ? (
            <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Link to="/favorites" className="btn btn-secondary btn-sm">
                <User size={15} />
                <span style={{ maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.fullName.split(' ')[0]}
                </span>
              </Link>
              <button
                type="button"
                className="btn-icon"
                onClick={logoutUser}
                title={t.auth.logout}
                aria-label={t.auth.logout}
              >
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm hide-mobile"
              onClick={() => openAuthModal('login')}
            >
              <User size={15} /> {t.auth.login}
            </button>
          )}

          <button
            type="button"
            className="btn-icon mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Mobil menyu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer fade-up">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                style={{ padding: '12px 16px', fontSize: '1rem' }}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/search"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ padding: '12px 16px', fontSize: '1rem' }}
            >
              Qidiruv
            </NavLink>
            <NavLink
              to="/favorites"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ padding: '12px 16px', fontSize: '1rem' }}
            >
              {t.nav.favorites} ({savedCount})
            </NavLink>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Til / Language:</span>
              <div className="lang-switcher">
                {['uz', 'ru', 'en'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`lang-btn ${lang === code ? 'active' : ''}`}
                    onClick={() => setLang(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ fontWeight: 600 }}>{user.fullName}</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    logoutUser();
                    setMobileOpen(false);
                  }}
                >
                  <LogOut size={15} /> {t.auth.logout}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal('login');
                }}
              >
                <User size={16} /> {t.auth.login} / {t.auth.register}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
