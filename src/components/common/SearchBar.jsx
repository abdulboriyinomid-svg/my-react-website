import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Scale, Building2, Layers, Wrench, Newspaper } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { lawsData } from '../../data/lawsData';
import { servicesData } from '../../data/servicesData';
import { categoriesData } from '../../data/categoriesData';
import { readClientCache } from '../../utils/apiClient';

const TOOLS_SEARCH_INDEX = [
  { id: 'calculator', title: 'Kalkulyator', path: '/tools?tab=calculator', type: 'Vosita' },
  { id: 'currency', title: 'Valyuta konvertori (Markaziy bank CBU)', path: '/tools?tab=currency', type: 'Vosita' },
  { id: 'qr', title: 'QR-kod generatori', path: '/tools?tab=qr', type: 'Vosita' },
  { id: 'calendar', title: 'O‘zbekiston taqvimi (Kalendar)', path: '/tools?tab=calendar', type: 'Vosita' },
  { id: 'weather', title: 'Ob-havo vidjeti (Jonli)', path: '/tools?tab=weather', type: 'Vosita' },
  { id: 'age', title: 'Yosh kalkulyatori', path: '/tools?tab=age', type: 'Vosita' },
  { id: 'percent', title: 'Foiz kalkulyatori', path: '/tools?tab=percent', type: 'Vosita' },
  { id: 'unit', title: 'O‘lchov birliklari konvertori', path: '/tools?tab=unit', type: 'Vosita' },
];

export default function SearchBar({ large = false, placeholder }) {
  const { t } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const liveLaws = readClientCache('laws_lexuz')?.data?.liveLaws || [];
    const liveNews = readClientCache('news_uz')?.data?.articles || [];
    const allLaws = [...lawsData, ...liveLaws];

    const matchedLaws = allLaws
      .filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.number.toLowerCase().includes(q) ||
          l.category.toLowerCase().includes(q) ||
          l.shortDesc.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((l) => ({
        id: l.id,
        title: l.title,
        subtitle: `${l.category} • ${l.number}`,
        path: `/laws/${l.id}`,
        badge: 'Qonun',
        icon: Scale,
      }));

    const matchedServices = servicesData
      .filter((s) => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q))
      .slice(0, 2)
      .map((s) => ({
        id: s.id,
        title: s.title,
        subtitle: s.category,
        path: `/services?selected=${s.id}`,
        badge: 'Xizmat',
        icon: Building2,
      }));

    const matchedCats = categoriesData
      .filter((c) => c.title.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q))
      .slice(0, 2)
      .map((c) => ({
        id: c.id,
        title: c.title,
        subtitle: 'Hayotiy soha',
        path: `/categories/${c.slug}`,
        badge: 'Soha',
        icon: Layers,
      }));

    const matchedTools = TOOLS_SEARCH_INDEX.filter((tool) => tool.title.toLowerCase().includes(q))
      .slice(0, 2)
      .map((tool) => ({
        id: tool.id,
        title: tool.title,
        subtitle: 'Kundalik vosita',
        path: tool.path,
        badge: 'Vosita',
        icon: Wrench,
      }));

    const matchedNews = liveNews
      .filter((n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q))
      .slice(0, 2)
      .map((n) => ({
        id: n.id,
        title: n.title,
        subtitle: n.sourceName,
        path: `/news/${n.id}`,
        badge: 'Yangilik',
        icon: Newspaper,
      }));

    return [...matchedLaws, ...matchedServices, ...matchedCats, ...matchedTools, ...matchedNews].slice(0, 8);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setFocused(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="search-box-wrap">
      <form className="search-box" onSubmit={handleSubmit} style={large ? { padding: '8px 10px 8px 20px' } : undefined}>
        <Search size={large ? 22 : 18} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          placeholder={placeholder || t.hero.searchPlaceholder}
          aria-label={t.hero.searchBtn}
          style={large ? { fontSize: '1.03rem', padding: '6px 0' } : undefined}
        />
        <button type="submit" className={`btn btn-primary ${large ? '' : 'btn-sm'}`}>
          {t.hero.searchBtn}
        </button>
      </form>

      {focused && query.trim().length >= 2 && (
        <div className="search-dropdown">
          {results.length > 0 ? (
            <>
              {results.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={`${item.badge}-${item.id}`}
                    type="button"
                    className="search-result-item"
                    style={{ width: '100%', textAlign: 'left' }}
                    onMouseDown={() => {
                      setFocused(false);
                      navigate(item.path);
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: 'var(--bg-tertiary)',
                          color: 'var(--brand-primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={17} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: '0.92rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.subtitle}</div>
                      </div>
                    </div>
                    <span className="badge badge-blue">{item.badge}</span>
                  </button>
                );
              })}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ width: '100%', marginTop: 4 }}
                onMouseDown={() => {
                  setFocused(false);
                  navigate(`/search?q=${encodeURIComponent(query.trim())}`);
                }}
              >
                Barcha natijalarni ko‘rish <ArrowRight size={15} />
              </button>
            </>
          ) : (
            <div style={{ padding: '14px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {t.common.noResults}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
