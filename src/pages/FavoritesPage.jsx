import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, Scale, Trash2, User } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { useApp } from '../context/AppContext';
import { lawsData } from '../data/lawsData';
import { readClientCache } from '../utils/apiClient';

export default function FavoritesPage() {
  const { favoriteLaws, toggleFavoriteLaw, bookmarks, toggleBookmark, user, openAuthModal } = useApp();

  const liveLaws = readClientCache('laws_lexuz')?.data?.liveLaws || [];
  const allKnownLaws = [...lawsData, ...liveLaws];
  const savedLawsList = allKnownLaws.filter((l) => favoriteLaws.includes(l.id));

  return (
    <div>
      <PageHeader
        title="Saqlangan qonunlar va xatcho‘plar"
        subtitle="Siz tanlagan muhim huquqiy hujjatlar, davlat xizmatlari va foydali ma’lumotlar (localStorage xotirasida saqlanadi)."
        breadcrumbs={[{ label: 'Saqlanganlar' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: 'var(--gradient-brand)',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <User size={22} />
              </span>
              <div>
                {user ? (
                  <>
                    <h3 style={{ fontSize: '1.1rem' }}>{user.fullName}</h3>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {user.email} {user.phone ? `• ${user.phone}` : ''}
                    </div>
                  </>
                ) : (
                  <>
                    <h3 style={{ fontSize: '1.1rem' }}>Mehmon foydalanuvchi</h3>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      Saqlangan ma’lumotlaringiz ushbu brauzerda saqlanmoqda.
                    </div>
                  </>
                )}
              </div>
            </div>
            {!user && (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => openAuthModal('login')}>
                Tizimga kirish / Ro‘yxatdan o‘tish
              </button>
            )}
          </div>

          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Scale size={22} color="var(--brand-primary)" /> Saqlangan qonunlar ({savedLawsList.length})
            </h2>
            {savedLawsList.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: 36 }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
                  Hozircha saqlangan qonunlar yo‘q.
                </p>
                <Link to="/laws" className="btn btn-primary btn-sm">
                  Qonunchilik bo‘limiga o‘tish
                </Link>
              </div>
            ) : (
              <div className="grid-2">
                {savedLawsList.map((law) => (
                  <div key={law.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge badge-blue">{law.category}</span>
                      <span className="badge badge-green">{law.number}</span>
                    </div>
                    <Link to={`/laws/${law.id}`} state={{ law }}>
                      <h3 style={{ fontSize: '1.1rem' }}>{law.title}</h3>
                    </Link>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{law.shortDesc}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 'auto' }}>
                      <a href={law.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                        Lex.uz <ExternalLink size={14} />
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ color: 'var(--brand-crimson)' }}
                        onClick={() => toggleFavoriteLaw(law.id)}
                      >
                        <Trash2 size={14} /> Olib tashlash
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bookmark size={22} color="var(--brand-primary)" /> Xatcho‘plar ({bookmarks.length})
            </h2>
            {bookmarks.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: 36 }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
                  Hozircha saqlangan xatcho‘plar yo‘q. Xizmatlar, sohalar yoki yangiliklarni xatcho‘pga qo‘shishingiz mumkin.
                </p>
                <Link to="/services" className="btn btn-secondary btn-sm">
                  Davlat xizmatlarini ko‘rish
                </Link>
              </div>
            ) : (
              <div className="grid-3">
                {bookmarks.map((bm) => (
                  <div key={`${bm.type}-${bm.id}`} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>
                      {bm.subtitle || bm.type}
                    </span>
                    <Link to={bm.path}>
                      <h3 style={{ fontSize: '1.05rem' }}>{bm.title}</h3>
                    </Link>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 10 }}>
                      <Link to={bm.path} className="btn btn-primary btn-sm">
                        Ochish
                      </Link>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => toggleBookmark(bm)}
                        aria-label="O‘chirish"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
