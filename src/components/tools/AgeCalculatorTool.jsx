import React, { useState } from 'react';
import { Cake } from 'lucide-react';

export default function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState('1998-05-15');

  const computeAge = () => {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    const now = new Date();
    if (isNaN(birth.getTime()) || birth > now) return null;

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((now - birth) / (1000 * 60 * 60 * 24));
    let nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < now) nextBirthday.setFullYear(now.getFullYear() + 1);
    const daysToNext = Math.ceil((nextBirthday - now) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, daysToNext };
  };

  const result = computeAge();

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card">
        <label style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>
          Tug‘ilgan sanangizni tanlang
        </label>
        <input
          type="date"
          className="input"
          value={birthDate}
          max={new Date().toISOString().split('T')[0]}
          onChange={(e) => setBirthDate(e.target.value)}
        />
        <p style={{ marginTop: 12, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Aniq yosh, oylar, kunlar va keyingi tug‘ilgan kungacha qolgan kunlar avtomatik hisoblanadi.
        </p>
      </div>

      <div className="card">
        {result ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Cake size={28} color="var(--brand-primary)" />
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sizning yoshingiz</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                  {result.years} yil, {result.months} oy, {result.days} kun
                </div>
              </div>
            </div>
            <div className="grid-2">
              <div style={{ background: 'var(--bg-tertiary)', padding: 14, borderRadius: 12 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Jami yashalgan kunlar</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                  {result.totalDays.toLocaleString()} kun
                </div>
              </div>
              <div style={{ background: 'var(--bg-tertiary)', padding: 14, borderRadius: 12 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Keyingi tug‘ilgan kungacha</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{result.daysToNext} kun</div>
              </div>
            </div>
          </div>
        ) : (
          <p style={{ color: 'var(--brand-crimson)' }}>Iltimos, to‘g‘ri tug‘ilgan sana kiriting.</p>
        )}
      </div>
    </div>
  );
}
