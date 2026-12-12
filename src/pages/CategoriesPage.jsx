import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Car,
  Compass,
  GraduationCap,
  HeartPulse,
  Home,
  Leaf,
  Receipt,
  Scale,
  Search,
  Store,
  Users,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { categoriesData } from '../data/categoriesData';

const CAT_ICONS = {
  Car,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Store,
  Receipt,
  Home,
  Leaf,
  Compass,
  Users,
  Scale,
};

export default function CategoriesPage() {
  const [query, setQuery] = useState('');

  const filtered = categoriesData.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Hayotiy sohalar va yo‘nalishlar"
        subtitle="Transport, ta’lim, sog‘liqni saqlash, ish, biznes, soliqlar, uy-joy, ekologiya, turizm, oila va fuqarolar huquqlari bo‘yicha to‘liq ma’lumotnoma."
        breadcrumbs={[{ label: 'Sohalar' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ maxWidth: 480, position: 'relative' }}>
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
              placeholder="Soha bo‘yicha qidirish..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="grid-3">
            {filtered.map((cat) => {
              const Icon = CAT_ICONS[cat.icon] || Compass;
              return (
                <Link
                  key={cat.id}
                  to={`/categories/${cat.slug}`}
                  className="card card-interactive"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}
                >
                  <div>
                    <span
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: 'rgba(0, 102, 204, 0.1)',
                        color: cat.color,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 14,
                      }}
                    >
                      <Icon size={24} />
                    </span>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{cat.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{cat.shortDesc}</p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: 12,
                      borderTop: '1px solid var(--border-color)',
                      color: 'var(--brand-primary)',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                    }}
                  >
                    <span>Qo‘llanmani ochish</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
