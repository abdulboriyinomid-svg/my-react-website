import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, Bookmark, ExternalLink, FileText, Loader2, Search, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import LiveStatusBar from '../components/common/LiveStatusBar';
import { LAW_CATEGORIES, lawsData } from '../data/lawsData';
import { useLiveData } from '../hooks/useLiveData';
import { useApp } from '../context/AppContext';

const LAWS_TTL_MS = 60 * 60 * 1000; // 1 hour

export default function LawsPage() {
  const { favoriteLaws, toggleFavoriteLaw, t } = useApp();
  const { data, loading, refreshing, error, warning, lastUpdated, refresh } = useLiveData(
    '/api/laws',
    'laws_lexuz',
    LAWS_TTL_MS,
    { autoRefreshMs: LAWS_TTL_MS }
  );

  const [selectedCat, setSelectedCat] = useState('Barcha qonunlar');
  const [sourceScope, setSourceScope] = useState('all'); // 'all' | 'core' | 'live'
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const combinedLaws = useMemo(() => {
    const live = data?.liveLaws || [];
    if (sourceScope === 'core') return lawsData;
    if (sourceScope === 'live') return live;
    // Merge verified core codes + latest live Lex.uz acts
    return [...live, ...lawsData];
  }, [data, sourceScope]);

  const filteredLaws = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = combinedLaws.filter((law) => {
      const catMatch = selectedCat === 'Barcha qonunlar' || law.category === selectedCat;
      const textMatch =
        !q ||
        law.title.toLowerCase().includes(q) ||
        law.number.toLowerCase().includes(q) ||
        law.shortDesc.toLowerCase().includes(q) ||
        law.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'date-desc') return (b.approvalDate || '').localeCompare(a.approvalDate || '');
      if (sortBy === 'date-asc') return (a.approvalDate || '').localeCompare(b.approvalDate || '');
      if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
      return a.number.localeCompare(b.number);
    });
  }, [combinedLaws, selectedCat, query, sortBy]);

  return (
    <div>
      <PageHeader
        title="Qonunchilik va me’yoriy-huquqiy hujjatlar"
        subtitle="O‘zbekiston Respublikasi Konstitutsiyasi, asosiy kodekslar va Lex.uz milliy bazasidan jonli yangilanuvchi qonun hujjatlari."
        breadcrumbs={[{ label: 'Qonunchilik' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <LiveStatusBar
            source={data?.source || 'Lex.uz — Qonunchilik ma’lumotlari milliy bazasi'}
            sourceUrl={data?.sourceUrl || 'https://lex.uz'}
            lastUpdated={lastUpdated}
            intervalLabel="Lex.uz RSS bilan sinxronlanadi (har 1 soatda)"
            refreshing={refreshing}
            warning={warning}
            error={error}
            onRefresh={refresh}
          />

          {/* Scope switcher: Core + Live Lex.uz */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${sourceScope === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSourceScope('all')}
            >
              Barchasi ({lawsData.length + (data?.liveLaws?.length || 0)})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${sourceScope === 'live' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSourceScope('live')}
            >
              Lex.uz so‘nggi hujjatlar ({data?.liveLaws?.length || 0})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${sourceScope === 'core' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSourceScope('core')}
            >
              Asosiy kodekslar va qonunlar ({lawsData.length})
            </button>
          </div>

          {/* Search & Sort bar */}
          <div className="card" style={{ padding: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 14, alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <Search
                  size={18}
                  style={{
                    position: 'absolute',
                    left: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  className="input"
                  style={{ paddingLeft: 42 }}
                  placeholder="Hujjat nomi, raqami (masalan O‘RQ-798) yoki kalit so‘z bo‘yicha qidiring..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ArrowUpDown size={17} color="var(--text-muted)" />
                <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Saralash">
                  <option value="date-desc">Sana: Yangilari avval</option>
                  <option value="date-asc">Sana: Eskilari avval</option>
                  <option value="title-asc">Alifbo bo‘yicha (A–Z)</option>
                  <option value="number">Hujjat raqami bo‘yicha</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
              {LAW_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${selectedCat === cat ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Topildi: {filteredLaws.length} ta hujjat ({selectedCat})
          </div>

          {loading && !data && sourceScope === 'live' ? (
            <div className="card" style={{ padding: 48, textAlign: 'center' }}>
              <Loader2 size={32} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 12px' }} />
              <p style={{ color: 'var(--text-secondary)' }}>Lex.uz rasmiy hujjatlari yuklanmoqda...</p>
            </div>
          ) : filteredLaws.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>{t.common.noResults}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSelectedCat('Barcha qonunlar');
                  setSourceScope('all');
                  setQuery('');
                }}
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className="grid-2">
              {filteredLaws.map((law) => {
                const saved = favoriteLaws.includes(law.id);
                return (
                  <article
                    key={law.id}
                    className="card card-interactive"
                    style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                      <span className="badge badge-blue">{law.category}</span>
                      <span className="badge badge-green">
                        <ShieldCheck size={13} /> {law.isLiveLex ? 'Lex.uz (Yangi)' : 'Tasdiqlangan'}
                      </span>
                    </div>

                    <div>
                      <Link to={`/laws/${law.id}`} state={{ law }}>
                        <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{law.title}</h3>
                      </Link>
                      <div style={{ display: 'flex', gap: 16, fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 10, flexWrap: 'wrap' }}>
                        <span>
                          <strong>Raqami:</strong> {law.number}
                        </span>
                        {law.approvalDate && (
                          <span>
                            <strong>Sana:</strong> {law.approvalDate}
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{law.shortDesc}</p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        flexWrap: 'wrap',
                        marginTop: 'auto',
                        paddingTop: 14,
                        borderTop: '1px solid var(--border-color)',
                      }}
                    >
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <Link to={`/laws/${law.id}`} state={{ law }} className="btn btn-primary btn-sm">
                          <FileText size={15} /> To‘liq sahifa
                        </Link>
                        <a href={law.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                          Lex.uz <ExternalLink size={14} />
                        </a>
                      </div>

                      <button
                        type="button"
                        className={`btn btn-sm ${saved ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => toggleFavoriteLaw(law.id)}
                      >
                        <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
                        {saved ? t.common.savedLaw : t.common.saveLaw}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
