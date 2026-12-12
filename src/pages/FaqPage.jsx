import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { faqData } from '../data/faqData';

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('Barchasi');
  const [openId, setOpenId] = useState(faqData[0]?.id || null);

  const categories = ['Barchasi', ...new Set(faqData.map((f) => f.category))];

  const filtered = faqData.filter((f) => {
    const catOk = selectedCat === 'Barchasi' || f.category === selectedCat;
    const q = query.trim().toLowerCase();
    const textOk = !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
    return catOk && textOk;
  });

  return (
    <div>
      <PageHeader
        title="Ko‘p beriladigan savollar (FAQ)"
        subtitle="Portal imkoniyatlari, Lex.uz qonunchilik bazasi, My.gov.uz xizmatlari va vositalardan foydalanish bo‘yicha javoblar."
        breadcrumbs={[{ label: 'Savollar (FAQ)' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 880, display: 'flex', flexDirection: 'column', gap: 22 }}>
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
              placeholder="Savol yoki kalit so‘z bo‘yicha qidiring..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map((cat) => (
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    style={{
                      width: '100%',
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      textAlign: 'left',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div>
                      <span className="badge badge-blue" style={{ marginBottom: 6 }}>
                        {faq.category}
                      </span>
                      <div style={{ fontSize: '1.02rem' }}>{faq.question}</div>
                    </div>
                    <ChevronDown
                      size={20}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '14px 22px 20px',
                        color: 'var(--text-secondary)',
                        borderTop: '1px solid var(--border-color)',
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
