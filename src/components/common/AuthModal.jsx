import React, { useState } from 'react';
import { X, LogIn, UserPlus, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, authMode, setAuthMode, loginUser, registerUser, t } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (authMode === 'login') {
      const res = loginUser({ email, password });
      if (!res.ok) setError(res.error);
    } else {
      if (!fullName.trim() || !email.trim() || password.length < 4) {
        setError('Iltimos, barcha maydonlarni to‘ldiring (parol kamida 4 belgi).');
        return;
      }
      const res = registerUser({ fullName, email, phone, password });
      if (!res.ok) setError(res.error);
    }
  };

  const fillDemoCredentials = () => {
    setAuthMode('login');
    setEmail('demo@myuzbekistan.uz');
    setPassword('demo123');
    setError('');
  };

  return (
    <div className="modal-backdrop" onClick={() => setAuthModalOpen(false)}>
      <div className="modal-panel fade-up" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="btn-icon"
          onClick={() => setAuthModalOpen(false)}
          style={{ position: 'absolute', top: 18, right: 18 }}
          aria-label="Yopish"
        >
          <X size={18} />
        </button>

        <div style={{ marginBottom: 20 }}>
          <span className="badge badge-blue" style={{ marginBottom: 10 }}>
            MyUzbekistan ID (Demo)
          </span>
          <h2 style={{ fontSize: '1.5rem' }}>
            {authMode === 'login' ? t.auth.login : t.auth.register}
          </h2>
        </div>

        <div className="demo-notice" style={{ marginBottom: 18 }}>
          <Info size={18} />
          <div>
            <div>{t.auth.demoNote}</div>
            {authMode === 'login' && (
              <button
                type="button"
                onClick={fillDemoCredentials}
                style={{
                  color: 'var(--brand-primary)',
                  fontWeight: 700,
                  marginTop: 6,
                  textDecoration: 'underline',
                  fontSize: '0.84rem',
                }}
              >
                Demo hisobni to‘ldirish (demo@myuzbekistan.uz / demo123)
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <button
            type="button"
            className={`btn btn-sm ${authMode === 'login' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => {
              setAuthMode('login');
              setError('');
            }}
          >
            <LogIn size={16} /> {t.auth.login}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${authMode === 'register' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => {
              setAuthMode('register');
              setError('');
            }}
          >
            <UserPlus size={16} /> {t.auth.register}
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {authMode === 'register' && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
                  {t.auth.fullName}
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Masalan: Azizbek Rahimov"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
                  {t.auth.phone}
                </label>
                <input
                  type="tel"
                  className="input"
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              {t.auth.email}
            </label>
            <input
              type="email"
              className="input"
              placeholder="name@example.uz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              {t.auth.password}
            </label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                background: 'rgba(206, 17, 38, 0.1)',
                color: 'var(--brand-crimson)',
                fontSize: '0.86rem',
                fontWeight: 500,
              }}
            >
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }}>
            {authMode === 'login' ? t.auth.login : t.auth.register}
          </button>
        </form>
      </div>
    </div>
  );
}
