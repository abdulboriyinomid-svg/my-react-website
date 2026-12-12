import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { useApp } from '../context/AppContext';

export default function ContactPage() {
  const { addToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Taklif va mulohaza');
  const [message, setMessage] = useState('');
  const [submissions, setSubmissions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('myuz_feedback_list') || '[]');
    } catch {
      return [];
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const entry = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      date: new Date().toLocaleString('uz-UZ'),
    };
    const next = [entry, ...submissions].slice(0, 5);
    setSubmissions(next);
    localStorage.setItem('myuz_feedback_list', JSON.stringify(next));
    setName('');
    setEmail('');
    setMessage('');
    addToast('Xabaringiz muvaffaqiyatli yuborildi (Demo saqlandi)!');
  };

  return (
    <div>
      <PageHeader
        title="Aloqa va qayta aloqa (Feedback)"
        subtitle="Portal bo‘yicha savol, taklif yoki mulohazalaringizni yuboring hamda ishonch telefonlari bilan tanishing."
        breadcrumbs={[{ label: 'Aloqa' }]}
      />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 16 }}>Bog‘lanish ma’lumotlari</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <MapPin size={20} color="var(--brand-primary)" style={{ marginTop: 2 }} />
                  <div>
                    <strong>Manzil</strong>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      Toshkent shahri, Amir Temur shoh ko‘chasi (Demo axborot markazi)
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Mail size={20} color="var(--brand-primary)" style={{ marginTop: 2 }} />
                  <div>
                    <strong>Elektron pochta</strong>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      info@myuzbekistan.uz (demo manzil)
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Phone size={20} color="var(--brand-primary)" style={{ marginTop: 2 }} />
                  <div>
                    <strong>Ishonch va favqulodda raqamlar</strong>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      1008 (Adliya), 1000 (Prezident qabulxonasi), 1148 (My.gov.uz), 101 / 102 / 103
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {submissions.length > 0 && (
              <div className="card">
                <h3 style={{ marginBottom: 12 }}>Oxirgi yuborilgan murojaatlar (Brauzerda saqlangan)</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {submissions.map((s) => (
                    <div key={s.id} style={{ padding: 12, borderRadius: 12, background: 'var(--bg-tertiary)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                        <span className="badge badge-green">
                          <CheckCircle2 size={12} /> Qabul qilindi
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>{s.date}</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.topic}</div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{s.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 16 }}>Qayta aloqa formasi</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Ismingiz
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Masalan: Dilshod Tursunov"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Elektron pochta
                </label>
                <input
                  type="email"
                  className="input"
                  placeholder="email@example.uz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Murojaat mavzusi
                </label>
                <select className="select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="Taklif va mulohaza">Taklif va mulohaza</option>
                  <option value="Qonunchilik bo‘yicha savol">Qonunchilik bo‘yicha savol</option>
                  <option value="Davlat xizmatlari bo‘yicha yordam">Davlat xizmatlari bo‘yicha yordam</option>
                  <option value="Texnik xatolik haqida xabar">Texnik xatolik haqida xabar</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Xabar matni
                </label>
                <textarea
                  className="textarea"
                  rows={5}
                  placeholder="Fikr yoki savolingizni yozing..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={17} /> Xabarni yuborish
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
