import React, { useState } from 'react';

export default function PercentageCalculatorTool() {
  const [p1, setP1] = useState('12');
  const [v1, setV1] = useState('1000000');

  const [part, setPart] = useState('250');
  const [whole, setWhole] = useState('1000');

  const [fromVal, setFromVal] = useState('500');
  const [toVal, setToVal] = useState('650');

  const res1 = ((parseFloat(p1) || 0) / 100) * (parseFloat(v1) || 0);
  const res2 = parseFloat(whole) ? ((parseFloat(part) || 0) / parseFloat(whole)) * 100 : 0;
  const res3 = parseFloat(fromVal)
    ? (((parseFloat(toVal) || 0) - parseFloat(fromVal)) / parseFloat(fromVal)) * 100
    : 0;

  return (
    <div className="grid-3">
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h4>Sondan foiz topish</h4>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Masalan: 1 000 000 so‘mning 12% i qancha?
        </div>
        <input type="number" className="input" value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Foiz (%)" />
        <input type="number" className="input" value={v1} onChange={(e) => setV1(e.target.value)} placeholder="Son" />
        <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-tertiary)', fontWeight: 800, color: 'var(--brand-primary)' }}>
          Natija: {res1.toLocaleString('uz-UZ', { maximumFractionDigits: 2 })}
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h4>Bir son ikkinchisining necha foizi?</h4>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Masalan: 250 soni 1000 ning necha foizi?
        </div>
        <input type="number" className="input" value={part} onChange={(e) => setPart(e.target.value)} placeholder="Qism" />
        <input type="number" className="input" value={whole} onChange={(e) => setWhole(e.target.value)} placeholder="Umumiy son" />
        <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-tertiary)', fontWeight: 800, color: 'var(--brand-primary)' }}>
          Natija: {res2.toFixed(2)}%
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h4>Foiz o‘zgarishini hisoblash</h4>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Qiymat necha foizga oshdi yoki kamaydi?
        </div>
        <input type="number" className="input" value={fromVal} onChange={(e) => setFromVal(e.target.value)} placeholder="Boshlang‘ich" />
        <input type="number" className="input" value={toVal} onChange={(e) => setToVal(e.target.value)} placeholder="Yangi qiymat" />
        <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-tertiary)', fontWeight: 800, color: res3 >= 0 ? '#15803d' : 'var(--brand-crimson)' }}>
          Natija: {res3 >= 0 ? '+' : ''}
          {res3.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
