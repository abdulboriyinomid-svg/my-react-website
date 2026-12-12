import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Loader2, TrendingDown, TrendingUp } from 'lucide-react';
import { useLiveData } from '../../hooks/useLiveData';
import LiveStatusBar from '../common/LiveStatusBar';

const CURRENCY_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (daily refresh)

export default function CurrencyConverterTool() {
  const { data, loading, refreshing, error, warning, lastUpdated, refresh } = useLiveData(
    '/api/currency',
    'currency_cbu',
    CURRENCY_TTL_MS,
    { autoRefreshMs: CURRENCY_TTL_MS }
  );

  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('UZS');

  const currencyMap = useMemo(() => {
    const map = {
      UZS: { code: 'UZS', nameUz: 'O‘zbekiston so‘mi', rate: 1, nominal: 1, diff: 0 },
    };
    for (const r of data?.rates || []) {
      map[r.code] = {
        ...r,
        perUnitUzs: r.rate / (r.nominal || 1),
      };
    }
    return map;
  }, [data]);

  const numericAmount = parseFloat(amount) || 0;
  const fromUnit = currencyMap[from]?.perUnitUzs ?? (from === 'UZS' ? 1 : 0);
  const toUnit = currencyMap[to]?.perUnitUzs ?? (to === 'UZS' ? 1 : 0);
  const converted = toUnit > 0 ? (numericAmount * fromUnit) / toUnit : 0;

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const featuredCodes = ['USD', 'EUR', 'RUB'];
  const featuredRates = (data?.rates || []).filter((r) => featuredCodes.includes(r.code));
  const otherRates = (data?.rates || []).filter((r) => !featuredCodes.includes(r.code));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <LiveStatusBar
        source={data?.source || 'O‘zbekiston Respublikasi Markaziy banki (CBU)'}
        sourceUrl={data?.sourceUrl || 'https://cbu.uz/uz/arkhiv-kursov-valyut/'}
        lastUpdated={lastUpdated}
        intervalLabel={
          data?.officialDate
            ? `Rasmiy sana: ${data.officialDate} • Har kuni avtomatik yangilanadi`
            : 'Har kuni avtomatik yangilanadi'
        }
        refreshing={refreshing}
        warning={warning}
        error={error}
        onRefresh={refresh}
      />

      {loading && !data ? (
        <div className="card" style={{ padding: 48, textAlign: 'center' }}>
          <Loader2 size={32} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Markaziy bank rasmiy valyuta kurslari yuklanmoqda...</p>
        </div>
      ) : data?.rates ? (
        <>
          <div className="grid-3">
            {featuredRates.map((item) => {
              const isUp = item.diff > 0;
              const isDown = item.diff < 0;
              return (
                <div key={item.code} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span className="badge badge-blue">
                      {item.nominal} {item.code}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        color: isUp ? '#15803d' : isDown ? 'var(--brand-crimson)' : 'var(--text-muted)',
                      }}
                    >
                      {isUp && <TrendingUp size={15} />}
                      {isDown && <TrendingDown size={15} />}
                      {item.diff > 0 ? '+' : ''}
                      {item.diff}
                    </span>
                  </div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                    {item.rate.toLocaleString('uz-UZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} so‘m
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {item.nameUz} • Sana: {item.date}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card">
            <div className="grid-3" style={{ alignItems: 'end' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Miqdor
                </label>
                <input
                  type="number"
                  className="input"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Qaysi valyutadan
                </label>
                <select className="select" value={from} onChange={(e) => setFrom(e.target.value)}>
                  {Object.values(currencyMap).map((info) => (
                    <option key={info.code} value={info.code}>
                      {info.code} — {info.nameUz}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Qaysi valyutaga
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <select className="select" value={to} onChange={(e) => setTo(e.target.value)}>
                    {Object.values(currencyMap).map((info) => (
                      <option key={info.code} value={info.code}>
                        {info.code} — {info.nameUz}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-secondary" onClick={swap} title="Almashtirish">
                    <ArrowLeftRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 24,
                padding: 20,
                borderRadius: 16,
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  CBU rasmiy kursi bo‘yicha ({data.officialDate})
                </div>
                <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                  {converted.toLocaleString('uz-UZ', { maximumFractionDigits: 2 })} {to}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['10', '100', '1000', '100000'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setAmount(preset)}
                  >
                    {Number(preset).toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {otherRates.length > 0 && (
            <div className="grid-3">
              {otherRates.map((item) => (
                <div key={item.code} className="card" style={{ padding: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>
                      {item.nominal} {item.code}
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: item.diff >= 0 ? '#15803d' : 'var(--brand-crimson)' }}>
                      {item.diff > 0 ? '+' : ''}
                      {item.diff}
                    </span>
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--brand-primary)', marginTop: 4 }}>
                    {item.rate.toLocaleString('uz-UZ', { minimumFractionDigits: 2 })} so‘m
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.nameUz}</div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}
