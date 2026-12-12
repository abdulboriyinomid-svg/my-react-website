import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import SearchBar from '../components/common/SearchBar';
import { lawsData } from '../data/lawsData';
import { servicesData } from '../data/servicesData';
import { categoriesData } from '../data/categoriesData';
import { faqData } from '../data/faqData';
import { useLiveData } from '../hooks/useLiveData';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get('q') || '').trim();
  const ql = q.toLowerCase();

  const liveLaws = useLiveData('/api/laws', 'laws_lexuz', 60 * 60 * 1000, { enabled: Boolean(ql) });
  const liveNews = useLiveData('/api/news', 'news_uz', 15 * 60 * 1000, { enabled: Boolean(ql) });

  const allLaws = [...lawsData, ...(liveLaws.data?.liveLaws || [])];
  const allNews = liveNews.data?.articles || [];

  const matchedLaws = ql
    ? allLaws.filter(
        (l) =>
          l.title.toLowerCase().includes(ql) ||
          l.shortDesc.toLowerCase().includes(ql) ||
          l.number.toLowerCase().includes(ql) ||
          l.category.toLowerCase().includes(ql)
      )
    : [];

  const matchedServices = ql
    ? servicesData.filter(
        (s) => s.title.toLowerCase().includes(ql) || s.shortDesc.toLowerCase().includes(ql)
      )
    : [];

  const matchedCategories = ql
    ? categoriesData.filter(
        (c) => c.title.toLowerCase().includes(ql) || c.shortDesc.toLowerCase().includes(ql)
      )
    : [];

  const matchedNews = ql
    ? allNews.filter((n) => n.title.toLowerCase().includes(ql) || n.summary.toLowerCase().includes(ql))
    : [];

  const matchedFaq = ql
    ? faqData.filter((f) => f.question.toLowerCase().includes(ql) || f.answer.toLowerCase().includes(ql))
    : [];

  const total =
    matchedLaws.length +
    matchedServices.length +
    matchedCategories.length +
    matchedNews.length +
    matchedFaq.length;

  return (
    <div>
      <PageHeader
        title="Portal bo‘ylab qidiruv"
        subtitle={q ? `“${q}” so‘rovi bo‘yicha ${total} ta natija topildi` : 'Qonunlar, xizmatlar, sohalar va yangiliklar ichidan qidiring'}
        breadcrumbs={[{ label: 'Qidiruv' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ maxWidth: 720 }}>
            <SearchBar large />
          </div>

          {!q && (
            <div className="card">
              <p style={{ color: 'var(--text-secondary)' }}>
                Qidirish uchun kalit so‘z kiriting (masalan: <strong>Konstitutsiya</strong>,{' '}
                <strong>pasport</strong>, <strong>soliq</strong>, <strong>turizm</strong>, <strong>QR</strong>).
              </p>
            </div>
          )}

          {q && total === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
              <p style={{ color: 'var(--text-muted)' }}>“{q}” bo‘yicha natija topilmadi.</p>
            </div>
          )}

          {matchedLaws.length > 0 && (
            <div>
              <h2 style={{ marginBottom: 14 }}>Qonunchilik ({matchedLaws.length})</h2>
              <div className="grid-2">
                {matchedLaws.map((l) => (
                  <Link key={l.id} to={`/laws/${l.id}`} state={{ law: l }} className="card card-interactive">
                    <span className="badge badge-blue" style={{ marginBottom: 8 }}>{l.category}</span>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{l.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{l.shortDesc}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedServices.length > 0 && (
            <div>
              <h2 style={{ marginBottom: 14 }}>Davlat xizmatlari ({matchedServices.length})</h2>
              <div className="grid-2">
                {matchedServices.map((s) => (
                  <Link key={s.id} to={`/services?selected=${s.id}`} className="card card-interactive">
                    <span className="badge badge-blue" style={{ marginBottom: 8 }}>{s.category}</span>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{s.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{s.shortDesc}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedCategories.length > 0 && (
            <div>
              <h2 style={{ marginBottom: 14 }}>Hayotiy sohalar ({matchedCategories.length})</h2>
              <div className="grid-3">
                {matchedCategories.map((c) => (
                  <Link key={c.id} to={`/categories/${c.slug}`} className="card card-interactive">
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{c.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{c.shortDesc}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedNews.length > 0 && (
            <div>
              <h2 style={{ marginBottom: 14 }}>Yangiliklar ({matchedNews.length})</h2>
              <div className="grid-2">
                {matchedNews.map((n) => (
                  <Link key={n.id} to={`/news/${n.id}`} state={{ article: n }} className="card card-interactive">
                    <span className="badge badge-green" style={{ marginBottom: 8 }}>{n.sourceName}</span>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{n.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{n.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedFaq.length > 0 && (
            <div>
              <h2 style={{ marginBottom: 14 }}>Savol-javoblar ({matchedFaq.length})</h2>
              <div className="grid-2">
                {matchedFaq.map((f) => (
                  <Link key={f.id} to="/faq" className="card card-interactive">
                    <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>{f.question}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{f.answer}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
