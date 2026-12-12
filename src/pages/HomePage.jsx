import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Calculator,
  Calendar,
  ChevronDown,
  CloudSun,
  Coins,
  ExternalLink,
  FileText,
  Loader2,
  MapPin,
  Percent,
  QrCode,
  RefreshCw,
  Ruler,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Building2,
  CreditCard,
  Baby,
  HeartHandshake,
  Landmark,
  FileCheck2,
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
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLiveData } from '../hooks/useLiveData';
import UzbekistanFlag from '../components/common/UzbekistanFlag';
import SearchBar from '../components/common/SearchBar';
import { servicesData } from '../data/servicesData';
import { lawsData } from '../data/lawsData';
import { categoriesData } from '../data/categoriesData';
import { faqData } from '../data/faqData';

const ICON_MAP = {
  CreditCard,
  Baby,
  HeartHandshake,
  Building2,
  Landmark,
  FileCheck2,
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

const QUICK_TOOLS = [
  { id: 'calculator', title: 'Kalkulyator', desc: 'Tezkor arifmetik hisob-kitoblar', icon: Calculator },
  { id: 'currency', title: 'Valyuta konvertori', desc: 'Markaziy bank (CBU) rasmiy kurslari', icon: Coins },
  { id: 'qr', title: 'QR-kod generatori', desc: 'Havola va matnlar uchun QR yaratish', icon: QrCode },
  { id: 'calendar', title: 'Taqvim (Kalendar)', desc: 'O‘zbekiston bayramlari bilan taqvim', icon: Calendar },
  { id: 'weather', title: 'Ob-havo vidjeti', desc: 'Shaharlar bo‘yicha jonli ob-havo', icon: CloudSun },
  { id: 'age', title: 'Yosh kalkulyatori', desc: 'Aniq yosh va kunlarni hisoblash', icon: UserCheck },
  { id: 'percent', title: 'Foiz kalkulyatori', desc: 'Kredit, soliq va chegirma foizlari', icon: Percent },
  { id: 'unit', title: 'Birliklar konvertori', desc: 'Sotix, gektar, metr va harorat', icon: Ruler },
];

export default function HomePage() {
  const { t, favoriteLaws, toggleFavoriteLaw } = useApp();
  const [openFaq, setOpenFaq] = useState(faqData[0]?.id || null);
  const [weatherCity, setWeatherCity] = useState('Toshkent');

  const weather = useLiveData(
    `/api/weather?city=${encodeURIComponent(weatherCity)}`,
    `weather_${weatherCity}`,
    30 * 60 * 1000
  );
  const currency = useLiveData('/api/currency', 'currency_cbu', 24 * 60 * 60 * 1000);
  const news = useLiveData('/api/news', 'news_uz', 15 * 60 * 1000);
  const liveLaws = useLiveData('/api/laws', 'laws_lexuz', 60 * 60 * 1000);

  const popularServices = servicesData.filter((s) => s.popular).slice(0, 6);
  const popularLaws = lawsData.filter((l) => l.popular).slice(0, 4);
  const latestArticles = (news.data?.articles || []).slice(0, 3);
  const featuredRates = (currency.data?.rates || []).filter((r) => ['USD', 'EUR', 'RUB'].includes(r.code));

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <img
          src="/images/tashkent-skyline.jpg"
          alt="Toshkent shahri manzarasi"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="fade-up">
            <div className="hero-badge">
              <UzbekistanFlag width={28} height={17} />
              <span>{t.hero.badge}</span>
            </div>

            <h1>{t.hero.title}</h1>
            <p className="hero-desc">{t.hero.subtitle}</p>

            <div style={{ marginBottom: 24, maxWidth: 660 }}>
              <SearchBar large />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/laws" className="btn btn-primary" style={{ background: '#ffffff', color: '#0052a3' }}>
                <Scale size={18} /> {t.hero.exploreLaws}
              </Link>
              <Link
                to="/services"
                className="btn"
                style={{ background: 'rgba(255,255,255,0.16)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.3)' }}
              >
                {t.nav.services} <ArrowRight size={17} />
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{lawsData.length + (liveLaws.data?.liveLaws?.length || 0)}+</strong>
                <span>{t.hero.statLaws}</span>
              </div>
              <div className="hero-stat">
                <strong>8</strong>
                <span>{t.hero.statServices}</span>
              </div>
              <div className="hero-stat">
                <strong>11</strong>
                <span>{t.hero.statCategories}</span>
              </div>
              <div className="hero-stat">
                <strong>8</strong>
                <span>{t.hero.statTools}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-card fade-up">
            <img src="/images/tashkent-skyline.jpg" alt="Toshkent manzarasi va zamonaviy binolar" />
            <div className="hero-visual-caption">
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#ffffff' }}>
                  {t.hero.tashkentCaption}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.78)' }}>
                  Lex.uz, CBU.uz va O‘zA bilan jonli integratsiya
                </div>
              </div>
              <UzbekistanFlag width={38} height={23} />
            </div>
          </div>
        </div>
      </section>

      {/* Live Weather & Official CBU Exchange Rates Strip */}
      <section style={{ marginTop: -28, position: 'relative', zIndex: 5, paddingBottom: 16 }}>
        <div className="container grid-2">
          {/* Live Weather Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-blue">
                  <CloudSun size={14} /> Jonli ob-havo
                </span>
                <select
                  className="select"
                  value={weatherCity}
                  onChange={(e) => setWeatherCity(e.target.value)}
                  style={{ width: 'auto', padding: '5px 10px', fontSize: '0.85rem' }}
                  aria-label="Shahar tanlash"
                >
                  {['Toshkent', 'Samarqand', 'Buxoro', 'Xiva', "Farg‘ona", 'Namangan', 'Andijon', 'Nukus', 'Termiz'].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
              </div>
              <Link to="/tools?tab=weather" className="btn btn-ghost btn-sm">
                5 kunlik prognoz <ArrowRight size={14} />
              </Link>
            </div>

            {weather.loading && !weather.data ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', padding: '8px 0' }}>
                <Loader2 size={18} className="spin" /> Ob-havo yuklanmoqda...
              </div>
            ) : weather.error && !weather.data ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--brand-crimson)', fontSize: '0.9rem' }}>
                <span>{weather.error}</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={weather.refresh}>
                  <RefreshCw size={14} />
                </button>
              </div>
            ) : weather.data?.current ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                    {weather.data.current.temperature}°C
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>{weather.data.current.condition}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={13} /> {weather.data.city} • Shamol {weather.data.current.windSpeed} km/s
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Har 30 daqiqada yangilanadi
                </span>
              </div>
            ) : null}
          </div>

          {/* Live CBU Currency Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-green">
                <Coins size={14} /> Markaziy bank (CBU.uz) rasmiy kurslari
              </span>
              <Link to="/tools?tab=currency" className="btn btn-ghost btn-sm">
                Konvertor <ArrowRight size={14} />
              </Link>
            </div>

            {currency.loading && !currency.data ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', padding: '8px 0' }}>
                <Loader2 size={18} className="spin" /> CBU kurslari yuklanmoqda...
              </div>
            ) : currency.error && !currency.data ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--brand-crimson)', fontSize: '0.9rem' }}>
                <span>{currency.error}</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={currency.refresh}>
                  <RefreshCw size={14} />
                </button>
              </div>
            ) : featuredRates.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                {featuredRates.map((rate) => (
                  <div key={rate.code} style={{ background: 'var(--bg-tertiary)', padding: '10px 12px', borderRadius: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700 }}>
                      <span>{rate.code}</span>
                      <span style={{ color: rate.diff >= 0 ? '#15803d' : 'var(--brand-crimson)', display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                        {rate.diff >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {rate.diff > 0 ? '+' : ''}
                        {rate.diff}
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--brand-primary)', marginTop: 2 }}>
                      {rate.rate.toLocaleString('uz-UZ')}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Popular Government Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                <ShieldCheck size={14} /> Elektron davlat xizmatlari
              </span>
              <h2 className="section-title">{t.sections.popularServices}</h2>
              <p className="section-subtitle">{t.sections.popularServicesSub}</p>
            </div>
            <Link to="/services" className="btn btn-secondary">
              {t.sections.viewAll} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {popularServices.map((srv) => {
              const Icon = ICON_MAP[srv.icon] || Building2;
              return (
                <Link
                  key={srv.id}
                  to={`/services?selected=${srv.id}`}
                  className="card card-interactive"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                      <span
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: 14,
                          background: 'rgba(0, 102, 204, 0.1)',
                          color: 'var(--brand-primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon size={22} />
                      </span>
                      <span className="badge badge-blue">{srv.category}</span>
                    </div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{srv.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{srv.shortDesc}</p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: 12,
                      borderTop: '1px solid var(--border-color)',
                      fontSize: '0.84rem',
                      color: 'var(--brand-primary)',
                      fontWeight: 600,
                    }}
                  >
                    <span>Muddat: {srv.duration.split('/')[0]}</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Laws */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                <Scale size={14} /> Lex.uz • Huquqiy baza
              </span>
              <h2 className="section-title">{t.sections.popularLaws}</h2>
              <p className="section-subtitle">{t.sections.popularLawsSub}</p>
            </div>
            <Link to="/laws" className="btn btn-secondary">
              {t.sections.viewAll} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-2">
            {popularLaws.map((law) => {
              const saved = favoriteLaws.includes(law.id);
              return (
                <div key={law.id} className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <span className="badge badge-blue">{law.category}</span>
                    <span className="badge badge-green">{law.number}</span>
                  </div>

                  <div>
                    <Link to={`/laws/${law.id}`}>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{law.title}</h3>
                    </Link>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{law.shortDesc}</p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/laws/${law.id}`} className="btn btn-primary btn-sm">
                        <FileText size={15} /> {t.common.readMore}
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Civic Categories Showcase + Samarkand Banner */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} /> 11 ta asosiy yo‘nalish
              </span>
              <h2 className="section-title">{t.sections.allCategories}</h2>
              <p className="section-subtitle">{t.sections.allCategoriesSub}</p>
            </div>
            <Link to="/categories" className="btn btn-secondary">
              {t.sections.viewAll} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-4" style={{ marginBottom: 28 }}>
            {categoriesData.slice(0, 8).map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Compass;
              return (
                <Link
                  key={cat.id}
                  to={`/categories/${cat.slug}`}
                  className="card card-interactive"
                  style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <span
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: 'rgba(0, 102, 204, 0.1)',
                      color: cat.color,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={21} />
                  </span>
                  <h3 style={{ fontSize: '1rem' }}>{cat.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {cat.shortDesc.slice(0, 78)}...
                  </p>
                </Link>
              );
            })}
          </div>

          <div
            className="card"
            style={{
              padding: 0,
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              alignItems: 'center',
            }}
          >
            <img
              src="/images/samarkand-registan.jpg"
              alt="Samarqand Registon maydoni"
              style={{ width: '100%', height: 240, objectFit: 'cover' }}
            />
            <div style={{ padding: 28 }}>
              <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                O‘zbekiston bo‘ylab sayohat
              </span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: 10 }}>
                Turizm, madaniy meros va hududiy imkoniyatlar
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
                Samarqand, Buxoro, Xiva va Toshkent bo‘yicha sayyohlik qo‘llanmasi, E-Visa va tezyurar poyezdlar haqida ma’lumot oling.
              </p>
              <Link to="/categories/tourism" className="btn btn-primary">
                Turizm bo‘limini ochish <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Useful Tools */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Amaliy vositalar</span>
              <h2 className="section-title">{t.sections.usefulTools}</h2>
              <p className="section-subtitle">{t.sections.usefulToolsSub}</p>
            </div>
            <Link to="/tools" className="btn btn-secondary">
              {t.sections.viewAll} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-4">
            {QUICK_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.id}
                  to={`/tools?tab=${tool.id}`}
                  className="card card-interactive"
                  style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'var(--gradient-brand)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={21} />
                  </span>
                  <h3 style={{ fontSize: '1.02rem' }}>{tool.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{tool.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Latest News */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Jonli axborot lentasi</span>
              <h2 className="section-title">{t.sections.latestNews}</h2>
              <p className="section-subtitle">{t.sections.latestNewsSub}</p>
            </div>
            <Link to="/news" className="btn btn-secondary">
              {t.sections.viewAll} <ArrowRight size={16} />
            </Link>
          </div>

          {news.loading && latestArticles.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center' }}>
              <Loader2 size={28} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 10px' }} />
              <p style={{ color: 'var(--text-secondary)' }}>So‘nggi yangiliklar yuklanmoqda...</p>
            </div>
          ) : news.error && latestArticles.length === 0 ? (
            <div className="card" style={{ padding: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <span style={{ color: 'var(--brand-crimson)' }}>{news.error}</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={news.refresh}>
                <RefreshCw size={14} /> Qayta urinish
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {latestArticles.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.id}`}
                  state={{ article: item }}
                  className="card card-interactive"
                  style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: '100%', height: 185, objectFit: 'cover' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span className="badge badge-blue">{item.sourceName}</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {new Date(item.publishedAt).toLocaleDateString('uz-UZ')}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.05rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {item.summary.slice(0, 120)}...
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Yordam markazi</span>
              <h2 className="section-title">{t.sections.faqTitle}</h2>
              <p className="section-subtitle">{t.sections.faqSub}</p>
            </div>
            <Link to="/faq" className="btn btn-secondary">
              {t.sections.viewAll} <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqData.slice(0, 4).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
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
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={19}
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
                        padding: '0 22px 18px',
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                        borderTop: '1px solid var(--border-color)',
                        paddingTop: 14,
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
