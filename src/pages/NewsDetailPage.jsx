import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Clock, ExternalLink, Loader2 } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { useLiveData } from '../hooks/useLiveData';
import { useApp } from '../context/AppContext';

export default function NewsDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const { toggleBookmark, isBookmarked, t } = useApp();

  const { data, loading } = useLiveData('/api/news', 'news_uz', 15 * 60 * 1000, {
    enabled: !location.state?.article,
  });

  const item =
    location.state?.article || (data?.articles || []).find((article) => article.id === id);

  if (loading && !item) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <Loader2 size={32} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 12px' }} />
        <p style={{ color: 'var(--text-secondary)' }}>Maqola yuklanmoqda...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: 12 }}>Yangilik topilmadi</h2>
        <Link to="/news" className="btn btn-primary">
          <ArrowLeft size={16} /> Yangiliklarga qaytish
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(item.id, 'news');
  const pubFormatted = new Date(item.publishedAt).toLocaleString('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div>
      <PageHeader
        title={item.title}
        subtitle={`${item.sourceName} • ${item.category} • ${pubFormatted}`}
        breadcrumbs={[{ label: 'Yangiliklar', to: '/news' }, { label: item.category }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100%', maxHeight: 400, objectFit: 'cover' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
            <div style={{ padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className="badge badge-blue">{item.category}</span>
                  <span className="badge badge-green">{item.sourceName}</span>
                </div>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={15} /> {pubFormatted}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: '1.04rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                <p>{item.fullText || item.summary}</p>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26, paddingTop: 18, borderTop: '1px solid var(--border-color)' }}>
                <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Asl manbada o‘qish ({item.sourceName}) <ExternalLink size={15} />
                </a>
                <button
                  type="button"
                  className={`btn ${bookmarked ? 'btn-primary' : 'btn-secondary'}`}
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
                  <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
                  {bookmarked ? t.common.bookmarked : t.common.bookmark}
                </button>
              </div>
            </div>
          </div>

          <Link to="/news" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>
            <ArrowLeft size={16} /> Barcha yangiliklarga qaytish
          </Link>
        </div>
      </section>
    </div>
  );
}
