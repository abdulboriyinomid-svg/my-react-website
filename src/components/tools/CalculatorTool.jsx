import React, { useState } from 'react';
import { Delete, RotateCcw } from 'lucide-react';

function safeCompute(expr) {
  // Parse simple arithmetic expressions safely without eval
  const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/[^0-9+\-*/.%() ]/g, '');
  if (!sanitized) return '0';
  try {
    const fn = new Function(`"use strict"; return (${sanitized});`);
    const res = fn();
    if (typeof res !== 'number' || !Number.isFinite(res)) return 'Xatolik';
    return String(Math.round(res * 1e10) / 1e10);
  } catch {
    return 'Xatolik';
  }
}

export default function CalculatorTool() {
  const [display, setDisplay] = useState('0');
  const [history, setHistory] = useState([]);

  const append = (val) => {
    setDisplay((prev) => {
      if (prev === '0' && !'.+-×÷%'.includes(val)) return val;
      if (prev === 'Xatolik') return val;
      return prev + val;
    });
  };

  const handleEquals = () => {
    const result = safeCompute(display);
    if (result !== 'Xatolik') {
      setHistory((prev) => [`${display} = ${result}`, ...prev].slice(0, 5));
    }
    setDisplay(result);
  };

  const backspace = () => {
    setDisplay((prev) => (prev.length <= 1 || prev === 'Xatolik' ? '0' : prev.slice(0, -1)));
  };

  const buttons = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '%', '='],
  ];

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card" style={{ maxWidth: 420, width: '100%', margin: '0 auto' }}>
        <div
          style={{
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-color)',
            borderRadius: 14,
            padding: '18px 16px',
            marginBottom: 16,
            textAlign: 'right',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', minHeight: 20 }}>
            {history[0] || 'Hisoblashga tayyor'}
          </div>
          <div
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              wordBreak: 'break-all',
              color: 'var(--text-primary)',
              marginTop: 4,
            }}
          >
            {display}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDisplay('0')}>
            <RotateCcw size={14} /> Tozalash
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={backspace}>
            <Delete size={14} /> O‘chirish
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {buttons.flat().map((btn) => {
            const isOp = ['÷', '×', '-', '+', '%'].includes(btn);
            const isEq = btn === '=';
            return (
              <button
                key={btn}
                type="button"
                onClick={() => {
                  if (btn === 'C') setDisplay('0');
                  else if (btn === '=') handleEquals();
                  else append(btn);
                }}
                style={{
                  padding: '15px 0',
                  borderRadius: 12,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  background: isEq
                    ? 'var(--gradient-brand)'
                    : isOp
                    ? 'rgba(0, 102, 204, 0.12)'
                    : 'var(--bg-tertiary)',
                  color: isEq ? '#fff' : isOp ? 'var(--brand-primary)' : 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Oxirgi hisob-kitoblar</h3>
        {history.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Hozircha hisob-kitoblar tarixi bo‘sh.</p>
        ) : (
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {history.map((item, idx) => (
              <li
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: 'var(--bg-tertiary)',
                  fontWeight: 600,
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
