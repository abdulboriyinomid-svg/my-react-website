import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';

const MONTHS_UZ = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'Iyun',
  'Iyul',
  'Avgust',
  'Sentabr',
  'Oktabr',
  'Noyabr',
  'Dekabr',
];

const WEEKDAYS_UZ = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];

const UZ_HOLIDAYS = {
  '01-01': 'Yangi yil bayrami',
  '01-14': 'Vatan himoyachilari kuni',
  '03-08': 'Xalqaro xotin-qizlar kuni',
  '03-21': 'Navro‘z umumxalq bayrami',
  '05-09': 'Xotira va qadrlash kuni',
  '09-01': 'O‘zbekiston Mustaqilligi kuni',
  '10-01': 'O‘qituvchi va murabbiylar kuni',
  '12-08': 'O‘zbekiston Konstitutsiyasi kuni',
};

export default function CalendarTool() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  };

  const monthHolidays = Object.entries(UZ_HOLIDAYS).filter(([key]) =>
    key.startsWith(String(month + 1).padStart(2, '0'))
  );

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <button type="button" className="btn-icon" onClick={prevMonth} aria-label="Oldingi oy">
            <ChevronLeft size={18} />
          </button>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.2rem' }}>
              {MONTHS_UZ[month]} {year}
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={goToday}>
              Bugun
            </button>
            <button type="button" className="btn-icon" onClick={nextMonth} aria-label="Keyingi oy">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, textAlign: 'center' }}>
          {WEEKDAYS_UZ.map((w) => (
            <div key={w} style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-muted)', padding: '6px 0' }}>
              {w}
            </div>
          ))}
          {cells.map((day, idx) => {
            if (!day) return <div key={idx} />;
            const key = `${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isToday =
              day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const holiday = UZ_HOLIDAYS[key];
            return (
              <div
                key={idx}
                title={holiday || undefined}
                style={{
                  padding: '10px 4px',
                  borderRadius: 10,
                  fontWeight: isToday || holiday ? 700 : 500,
                  background: isToday
                    ? 'var(--gradient-brand)'
                    : holiday
                    ? 'rgba(30, 181, 58, 0.14)'
                    : 'var(--bg-tertiary)',
                  color: isToday ? '#fff' : holiday ? '#15803d' : 'var(--text-primary)',
                  border: holiday ? '1px solid rgba(30, 181, 58, 0.35)' : '1px solid transparent',
                }}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <CalendarDays size={20} color="var(--brand-primary)" /> O‘zbekiston davlat bayramlari
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Object.entries(UZ_HOLIDAYS).map(([md, label]) => {
            const [m, d] = md.split('-');
            const isCurrent = Number(m) - 1 === month;
            return (
              <div
                key={md}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: isCurrent ? 'rgba(0, 102, 204, 0.1)' : 'var(--bg-tertiary)',
                  border: isCurrent ? '1px solid var(--brand-primary)' : '1px solid transparent',
                }}
              >
                <span style={{ fontWeight: 600 }}>{label}</span>
                <span className="badge badge-blue">
                  {Number(d)}-{MONTHS_UZ[Number(m) - 1]}
                </span>
              </div>
            );
          })}
        </div>
        {monthHolidays.length > 0 && (
          <p style={{ marginTop: 12, fontSize: '0.85rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
            Ushbu oyda {monthHolidays.length} ta muhim sana mavjud.
          </p>
        )}
      </div>
    </div>
  );
}
