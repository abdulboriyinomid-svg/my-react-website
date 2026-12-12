import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Baby,
  Bookmark,
  Building,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  FileCheck2,
  HandHeart,
  HeartHandshake,
  Info,
  Landmark,
  X,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { servicesData } from '../data/servicesData';
import { useApp } from '../context/AppContext';

const SERVICE_ICONS = {
  CreditCard,
  Baby,
  HeartHandshake,
  Building2,
  Landmark,
  HandHeart,
  FileCheck2,
  Building,
};

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toggleBookmark, isBookmarked, t } = useApp();
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const selId = searchParams.get('selected');
    if (selId) {
      const found = servicesData.find((s) => s.id === selId);
      if (found) setSelectedService(found);
    }
  }, [searchParams]);

  const categories = ['Barchasi', ...new Set(servicesData.map((s) => s.category))];
  const filtered =
    activeCategory === 'Barchasi'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  const openDetail = (srv) => {
    setSelectedService(srv);
    setSearchParams({ selected: srv.id });
  };

  const closeDetail = () => {
    setSelectedService(null);
    setSearchParams({});
  };

  return (
    <div>
      <PageHeader
        title="Davlat xizmatlari"
        subtitle="Pasport va ID-karta, FHDYo, kadastr, pensiya, ijtimoiy nafaqalar va elektron murojaatlar bo‘yicha bosqichma-bosqich qo‘llanmalar."
        breadcrumbs={[{ label: 'Davlat xizmatlari' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="demo-notice">
            <Info size={18} />
            <span>
              <strong>Ma’lumotnoma (Demo qo‘llanma):</strong> Har bir xizmat bo‘yicha bosqichlar fuqarolarga qulaylik
              uchun jamlangan. Rasmiy ariza topshirish uchun <strong>My.gov.uz</strong> yoki Davlat xizmatlari
              markazlariga murojaat qiling.
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {filtered.map((srv) => {
              const Icon = SERVICE_ICONS[srv.icon] || Building2;
              const bookmarked = isBookmarked(srv.id, 'service');
              return (
                <div
                  key={srv.id}
                  className="card card-interactive"
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: 'rgba(0, 102, 204, 0.1)',
                        color: 'var(--brand-primary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={24} />
                    </span>
                    <span className="badge badge-blue">{srv.category}</span>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{srv.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{srv.shortDesc}</p>
                  </div>

                  <div style={{ display: 'flex', gap: 16, fontSize: '0.84rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={14} /> {srv.duration}
                    </span>
                    <span>
                      <strong>To‘lov:</strong> {srv.fee}
                    </span>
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
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => openDetail(srv)}>
                        Tartibini ko‘rish
                      </button>
                      <a href={srv.portalUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                        Rasmiy portal <ExternalLink size={14} />
                      </a>
                    </div>

                    <button
                      type="button"
                      className={`btn btn-sm ${bookmarked ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() =>
                        toggleBookmark({
                          id: srv.id,
                          type: 'service',
                          title: srv.title,
                          subtitle: srv.category,
                          path: `/services?selected=${srv.id}`,
                        })
                      }
                    >
                      <Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'} />
                      {bookmarked ? t.common.bookmarked : t.common.bookmark}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {selectedService && (
        <div className="modal-backdrop" onClick={closeDetail}>
          <div className="modal-panel modal-panel-lg fade-up" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="btn-icon"
              onClick={closeDetail}
              style={{ position: 'absolute', top: 18, right: 18 }}
              aria-label="Yopish"
            >
              <X size={18} />
            </button>

            <span className="badge badge-blue" style={{ marginBottom: 10 }}>
              {selectedService.category}
            </span>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 10, paddingRight: 40 }}>{selectedService.title}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>{selectedService.shortDesc}</p>

            <div className="grid-2" style={{ marginBottom: 20 }}>
              <div style={{ background: 'var(--bg-tertiary)', padding: 14, borderRadius: 12 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ko‘rib chiqish muddati</div>
                <div style={{ fontWeight: 700 }}>{selectedService.duration}</div>
              </div>
              <div style={{ background: 'var(--bg-tertiary)', padding: 14, borderRadius: 12 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Xizmat narxi</div>
                <div style={{ fontWeight: 700 }}>{selectedService.fee}</div>
              </div>
            </div>

            <h3 style={{ fontSize: '1.08rem', marginBottom: 10 }}>Bosqichma-bosqich tartib</h3>
            <ol style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {selectedService.steps.map((st, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: 'var(--bg-tertiary)',
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: 'var(--brand-primary)',
                      color: '#fff',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>

            <h3 style={{ fontSize: '1.08rem', marginBottom: 10 }}>Kerakli hujjatlar</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
              {selectedService.documents.map((doc, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} color="var(--brand-accent)" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={selectedService.portalUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                Rasmiy portalga o‘tish <ExternalLink size={16} />
              </a>
              <a href={selectedService.lexUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                Huquqiy asos (Lex.uz) <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
