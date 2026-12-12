import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Clock, ExternalLink, Loader2, ArrowRight, Newspaper } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import LiveStatusBar from '../components/common/LiveStatusBar';
import { useLiveData } from '../hooks/useLiveData';
import { useApp } from '../context/AppContext';

const NEWS_TTL_MS = 15 * 60 * 1000; // 15 minutes

function formatDateUz(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function NewsPage() {
  const { toggleBookmark, isBookmarked, t } = useApp();
  const { data, loading, refreshing, error, warning, lastUpdated, refresh } = useLiveData(
    '/api/news',
    'news_uz',
    NEWS_TTL_MS,
    { autoRefreshMs: NEWS_TTL_MS }
  );

  const [selectedSource, setSelectedSource] = useState('Barchasi');

  const articles = data?.articles || [];
  const sourceFilters = useMemo(
    () => ['Barchasi', ...new Set(articles.map((a) => a.sourceName))],
    [articles]
  );

  const filtered =
    selectedSource === 'Barchasi'
      ? articles
      : articles.filter((a) => a.sourceName === selectedSource);

  return (
    <div>
      <PageHeader
        title="O‘zbekiston yangiliklari (Jonli)"
        subtitle="O‘zbekiston Milliy axborot agentligi (O‘zA) va ishonchli yangilik manbalaridan avtomatik yangilanuvchi xabarlar."
        breadcrumbs={[{ label: 'Yangiliklar' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <LiveStatusBar
            source={data?.sources?.join(', ') || 'O‘zA (uza.uz), Kun.uz'}
            sourceUrl="https://uza.uz/uz"
            lastUpdated={lastUpdated}
            intervalLabel="Har 15 daqiqada avtomatik yangilanadi"
            refreshing={refreshing}
            warning={warning}
            error={error}
            onRefresh={refresh}
          />

          {sourceFilters.length > 1 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {sourceFilters.map((src) => (
                <button
                  key={src}
                  type="button"
                  className={`btn btn-sm ${selectedSource === src ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedSource(src)}
                >
                  {src}
                </button>
              ))}
            </div>
          )}

          {loading && articles.length === 0 ? (
            <div className="card" style={{ padding: 54, textAlign: 'center' }}>
              <Loader2 size={34} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 12px' }} />
              <p style={{ color: 'var(--text-secondary)' }}>So‘nggi yangiliklar rasmiy manbalardan yuklanmoqda...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center' }}>
              <Newspaper size={32} style={{ color: 'var(--text-muted)', margin: '0 auto 10px' }} />
              <p style={{ color: 'var(--text-muted)' }}>
                {error ? 'Yangiliklarni yuklab bo‘lmadi. Yuqoridagi “Qayta urinish” tugmasini bosing.' : t.common.noResults}
              </p>
            </div>
          ) : (
            <div className="grid-2">
              {filtered.map((item) => {
                const bookmarked = isBookmarked(item.id, 'news');
                return (
                  <article
                    key={item.id}
                    className="card card-interactive"
                    style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: '100%', height: 210, objectFit: 'cover' }}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}
                    <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                        <span className="badge badge-blue">{item.category}</span>
                        <span className="badge badge-green">{item.sourceName}</span>
                      </div>

                      <Link to={`/news/${item.id}`} state={{ article: item }}>
                        <h3 style={{ fontSize: '1.15rem' }}>{item.title}</h3>
                      </Link>
                      {item.summary && (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{item.summary}</p>
                      )}

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                          flexWrap: 'wrap',
                          marginTop: 'auto',
                          paddingTop: 14,
                          borderTop: '1px solid var(--border-color)',
                        }}
                      >
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Clock size={14} /> {formatDateUz(item.publishedAt)}
                        </span>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className={`btn btn-sm ${bookmarked ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() =>
                              toggleBookmark({
                                id: item.id,
                                type: 'news',
                                title: item.title,
                                subtitle: item.sourceName,
                                path: `/news/${item.id}`,
                              })
                            }
                          >
                            <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                            {bookmarked ? t.common.bookmarked : t.common.bookmark}
                          </button>
                          <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                            Manba <ExternalLink size={13} />
                          </a>
                          <Link to={`/news/${item.id}`} state={{ article: item }} className="btn btn-primary btn-sm">
                            O‘qish <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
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
