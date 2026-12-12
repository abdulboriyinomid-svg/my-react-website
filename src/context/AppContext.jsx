import React, { createContext, useContext, useEffect, useState } from 'react';
import { getTranslation } from '../data/translations';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  THEME: 'myuz_theme',
  LANG: 'myuz_lang',
  FAV_LAWS: 'myuz_fav_laws',
  BOOKMARKS: 'myuz_bookmarks',
  USER: 'myuz_current_user',
  USERS_DB: 'myuz_users_db',
  FEEDBACK: 'myuz_feedback_list',
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEYS.THEME) || 'light');
  const [lang, setLang] = useState(() => localStorage.getItem(STORAGE_KEYS.LANG) || 'uz');
  const [favoriteLaws, setFavoriteLaws] = useState(() => readJSON(STORAGE_KEYS.FAV_LAWS, []));
  const [bookmarks, setBookmarks] = useState(() => readJSON(STORAGE_KEYS.BOOKMARKS, []));
  const [user, setUser] = useState(() => readJSON(STORAGE_KEYS.USER, null));
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAV_LAWS, JSON.stringify(favoriteLaws));
  }, [favoriteLaws]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleFavoriteLaw = (lawId) => {
    const exists = favoriteLaws.includes(lawId);
    setFavoriteLaws((prev) =>
      prev.includes(lawId) ? prev.filter((id) => id !== lawId) : [...prev, lawId]
    );
    addToast(
      exists
        ? lang === 'ru'
          ? 'Закон удалён из сохранённых'
          : lang === 'en'
          ? 'Removed from saved laws'
          : 'Qonun saqlanganlardan olib tashlandi'
        : lang === 'ru'
        ? 'Закон сохранён в избранное'
        : lang === 'en'
        ? 'Law saved to favorites'
        : 'Qonun saqlanganlarga qo‘shildi'
    );
  };

  const toggleBookmark = (item) => {
    // item: { id, type, title, path, subtitle }
    const exists = bookmarks.some((b) => b.id === item.id && b.type === item.type);
    setBookmarks((prev) =>
      prev.some((b) => b.id === item.id && b.type === item.type)
        ? prev.filter((b) => !(b.id === item.id && b.type === item.type))
        : [{ ...item, savedAt: new Date().toISOString() }, ...prev]
    );
    addToast(
      exists
        ? lang === 'ru'
          ? 'Удалено из закладок'
          : lang === 'en'
          ? 'Removed from bookmarks'
          : 'Xatcho‘pdan olib tashlandi'
        : lang === 'ru'
        ? 'Добавлено в закладки'
        : lang === 'en'
        ? 'Added to bookmarks'
        : 'Xatcho‘pga saqlandi'
    );
  };

  const isBookmarked = (id, type) => bookmarks.some((b) => b.id === id && b.type === type);

  const registerUser = ({ fullName, email, phone, password }) => {
    const users = readJSON(STORAGE_KEYS.USERS_DB, []);
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'Bu elektron pochta allaqachon ro‘yxatdan o‘tgan.' };
    }
    const newUser = {
      id: 'usr_' + Date.now(),
      fullName,
      email,
      phone,
      password,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify([...users, newUser]));
    const safeUser = { id: newUser.id, fullName, email, phone };
    setUser(safeUser);
    setAuthModalOpen(false);
    addToast(`Xush kelibsiz, ${fullName}!`);
    return { ok: true };
  };

  const loginUser = ({ email, password }) => {
    const users = readJSON(STORAGE_KEYS.USERS_DB, []);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      // Allow demo quick login if exact demo account used
      if (email === 'demo@myuzbekistan.uz' && password === 'demo123') {
        const demoUser = {
          id: 'usr_demo',
          fullName: 'Alisher Karimov (Demo)',
          email: 'demo@myuzbekistan.uz',
          phone: '+998 90 123 45 67',
        };
        setUser(demoUser);
        setAuthModalOpen(false);
        addToast('Demo hisob orqali tizimga kirildi!');
        return { ok: true };
      }
      return {
        ok: false,
        error: 'Email yoki parol noto‘g‘ri. Demo uchun: demo@myuzbekistan.uz / demo123',
      };
    }
    setUser({ id: found.id, fullName: found.fullName, email: found.email, phone: found.phone });
    setAuthModalOpen(false);
    addToast(`Xush kelibsiz, ${found.fullName}!`);
    return { ok: true };
  };

  const logoutUser = () => {
    setUser(null);
    addToast('Tizimdan chiqdingiz');
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const t = getTranslation(lang);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        t,
        favoriteLaws,
        toggleFavoriteLaw,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        user,
        registerUser,
        loginUser,
        logoutUser,
        authModalOpen,
        setAuthModalOpen,
        authMode,
        setAuthMode,
        openAuthModal,
        toasts,
        addToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
