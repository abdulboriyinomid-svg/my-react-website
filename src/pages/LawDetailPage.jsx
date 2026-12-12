import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, Copy, ExternalLink, Info, Loader2, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { lawsData } from '../data/lawsData';
import { useLiveData } from '../hooks/useLiveData';
import { useApp } from '../context/AppContext';

export default function LawDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const { favoriteLaws, toggleFavoriteLaw, addToast, t } = useApp();

  const staticLaw = lawsData.find((item) => item.id === id);
  const { data, loading } = useLiveData('/api/laws', 'laws_lexuz', 60 * 60 * 1000, {
    enabled: !staticLaw && !location.state?.law,
  });

  const law =
    location.state?.law ||
    staticLaw ||
    (data?.liveLaws || []).find((item) => item.id === id);

  if (loading && !law) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <Loader2 size={32} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 12px' }} />
        <p style={{ color: 'var(--text-secondary)' }}>Huquqiy hujjat ma’lumotlari yuklanmoqda...</p>
      </div>
    );
  }

  if (!law) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: 12 }}>Hujjat topilmadi</h2>
        <Link to="/laws" className="btn btn-primary">
          <ArrowLeft size={16} /> Qonunchilik sahifasiga qaytish
        </Link>
      </div>
    );
  }

  const saved = favoriteLaws.includes(law.id);
  const related = lawsData.filter((l) => l.id !== law.id).slice(0, 3);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast('Sahifa havolasi nusxalandi');
  };

  return (
    <div>
      <PageHeader
        title={law.title}
        subtitle={`${law.category} • Hujjat raqami: ${law.number} • Sana: ${law.approvalDate || '—'}`}
        breadcrumbs={[{ label: 'Qonunchilik', to: '/laws' }, { label: law.number }]}
      />

      <section className="section">
        <div className="container detail-layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {law.demoNote && (
              <div className="demo-notice">
                <Info size={19} />
                <div>
                  <strong>Ma’lumotnoma sharhi:</strong> {law.demoNote}
                </div>
              </div>
            )}

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
                <span className="badge badge-blue">{law.category}</span>
                <span className="badge badge-green">
                  <ShieldCheck size={14} /> Rasmiy Lex.uz manbasi
                </span>
              </div>

              <h2 style={{ fontSize: '1.35rem', marginBottom: 12 }}>Hujjat tafsilotlari</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 22, fontSize: '1rem' }}>
                {law.shortDesc}
              </p>

              {Array.isArray(law.keyPoints) && law.keyPoints.length > 0 && (
                <>
                  <h3 style={{ fontSize: '1.12rem', marginBottom: 12 }}>Asosiy yo‘nalishlar</h3>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {law.keyPoints.map((pt, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 10,
                          padding: '12px 14px',
                          borderRadius: 12,
                          background: 'var(--bg-tertiary)',
                        }}
                      >
                        <CheckCircle2 size={18} color="var(--brand-primary)" style={{ marginTop: 2, flexShrink: 0 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <a href={law.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  {t.common.officialSource} <ExternalLink size={16} />
                </a>
                <button
                  type="button"
                  className={`btn ${saved ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => toggleFavoriteLaw(law.id)}
                >
                  <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
                  {saved ? t.common.savedLaw : t.common.saveLaw}
                </button>
                <button type="button" className="btn btn-secondary" onClick={copyLink}>
                  <Copy size={16} /> Havolani nusxalash
                </button>
              </div>
            </div>

            <Link to="/laws" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>
              <ArrowLeft size={16} /> Barcha qonunlarga qaytish
            </Link>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <h3 style={{ marginBottom: 14 }}>Hujjat rekvizitlari</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Raqami:</span>
                  <strong>{law.number}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Qabul qilingan:</span>
                  <strong>{law.approvalDate || '—'}</strong>
                </div>
                {law.effectiveDate && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Kuchga kirishi:</span>
                    <strong>{law.effectiveDate}</strong>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Toifa:</span>
                  <strong>{law.category}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Rasmiy manba:</span>
                  <a href={law.sourceUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                    Lex.uz ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Asosiy kodekslar</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={`/laws/${r.id}`}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      background: 'var(--bg-tertiary)',
                      display: 'block',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 3 }}>{r.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{r.number}</div>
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
