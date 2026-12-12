import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, ExternalLink, Info, Lightbulb } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { categoriesData } from '../data/categoriesData';
import { useApp } from '../context/AppContext';

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const { toggleBookmark, isBookmarked, t } = useApp();

  const category = categoriesData.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: 12 }}>Soha topilmadi</h2>
        <Link to="/categories" className="btn btn-primary">
          <ArrowLeft size={16} /> Barcha sohalarga qaytish
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(category.id, 'category');
  const otherCats = categoriesData.filter((c) => c.id !== category.id).slice(0, 5);

  return (
    <div>
      <PageHeader
        title={category.title}
        subtitle={category.shortDesc}
        breadcrumbs={[{ label: 'Sohalar', to: '/categories' }, { label: category.title }]}
      />

      <section className="section">
        <div className="container detail-layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {category.image && (
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={category.image}
                  alt={category.title}
                  style={{ width: '100%', height: 280, objectFit: 'cover' }}
                />
              </div>
            )}

            <div className="demo-notice">
              <Info size={18} />
              <span>
                <strong>Ma’lumotnoma (Demo sharh):</strong> Ushbu sahifadagi ma’lumotlar umumiy yo‘riqnoma sifatida
                berilgan. Rasmiy yangiliklar va aniq tartiblar uchun quyidagi davlat manbalariga murojaat qiling.
              </span>
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                <h2 style={{ fontSize: '1.35rem' }}>Asosiy ma’lumotlar va qoidalar</h2>
                <button
                  type="button"
                  className={`btn btn-sm ${bookmarked ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() =>
                    toggleBookmark({
                      id: category.id,
                      type: 'category',
                      title: category.title,
                      subtitle: 'Hayotiy soha',
                      path: `/categories/${category.slug}`,
                    })
                  }
                >
                  <Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'} />
                  {bookmarked ? t.common.bookmarked : t.common.bookmark}
                </button>
              </div>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {category.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: 12,
                      padding: '12px 16px',
                      borderRadius: 12,
                      background: 'var(--bg-tertiary)',
                    }}
                  >
                    <CheckCircle2 size={18} color="var(--brand-primary)" style={{ marginTop: 3, flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <Lightbulb size={20} color="var(--brand-gold)" /> Foydali tavsiyalar
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {category.tips.map((tip, i) => (
                  <li key={i} style={{ color: 'var(--text-secondary)', paddingLeft: 14, borderLeft: '3px solid var(--brand-primary)' }}>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/categories" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>
              <ArrowLeft size={16} /> Barcha sohalarga qaytish
            </Link>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <h3 style={{ marginBottom: 14 }}>Rasmiy manbalar</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {category.officialLinks.map((lnk, idx) => (
                  <a
                    key={idx}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ justifyContent: 'space-between' }}
                  >
                    <span>{lnk.label}</span>
                    <ExternalLink size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 14 }}>Boshqa sohalar</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {otherCats.map((oc) => (
                  <Link
                    key={oc.id}
                    to={`/categories/${oc.slug}`}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'var(--bg-tertiary)',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    {oc.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
