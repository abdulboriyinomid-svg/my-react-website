import React, { useState } from 'react';

const UNIT_GROUPS = {
  length: {
    label: 'Uzunlik',
    units: {
      m: { name: 'Metr (m)', factor: 1 },
      km: { name: 'Kilometr (km)', factor: 1000 },
      cm: { name: 'Santimetr (cm)', factor: 0.01 },
      mm: { name: 'Millimetr (mm)', factor: 0.001 },
      mi: { name: 'Milya (mi)', factor: 1609.344 },
    },
  },
  weight: {
    label: 'Og‘irlik',
    units: {
      kg: { name: 'Kilogramm (kg)', factor: 1 },
      g: { name: 'Gramm (g)', factor: 0.001 },
      t: { name: 'Tonna (t)', factor: 1000 },
      lb: { name: 'Funt (lb)', factor: 0.453592 },
    },
  },
  area: {
    label: 'Maydon (Sotix / Gektar)',
    units: {
      m2: { name: 'Kvadrat metr (m²)', factor: 1 },
      sotix: { name: 'Sotix (100 m²)', factor: 100 },
      ha: { name: 'Gektar (ga)', factor: 10000 },
      km2: { name: 'Kvadrat kilometr (km²)', factor: 1000000 },
    },
  },
  temp: {
    label: 'Harorat',
    units: {
      C: { name: 'Selsiy (°C)' },
      F: { name: 'Farengeyt (°F)' },
      K: { name: 'Kelvin (K)' },
    },
  },
};

export default function UnitConverterTool() {
  const [group, setGroup] = useState('area');
  const [val, setVal] = useState('6');
  const [from, setFrom] = useState('sotix');
  const [to, setTo] = useState('m2');

  const handleGroupChange = (nextGroup) => {
    setGroup(nextGroup);
    const keys = Object.keys(UNIT_GROUPS[nextGroup].units);
    setFrom(keys[0]);
    setTo(keys[1] || keys[0]);
  };

  const computeResult = () => {
    const num = parseFloat(val);
    if (isNaN(num)) return 0;
    if (group === 'temp') {
      let celsius = num;
      if (from === 'F') celsius = ((num - 32) * 5) / 9;
      if (from === 'K') celsius = num - 273.15;
      if (to === 'C') return celsius;
      if (to === 'F') return (celsius * 9) / 5 + 32;
      return celsius + 273.15;
    }
    const u = UNIT_GROUPS[group].units;
    const base = num * u[from].factor;
    return base / u[to].factor;
  };

  const result = computeResult();
  const currentUnits = UNIT_GROUPS[group].units;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {Object.entries(UNIT_GROUPS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            className={`btn btn-sm ${group === key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleGroupChange(key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="grid-3">
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
              Qiymat
            </label>
            <input type="number" className="input" value={val} onChange={(e) => setVal(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
              Dan
            </label>
            <select className="select" value={from} onChange={(e) => setFrom(e.target.value)}>
              {Object.entries(currentUnits).map(([k, u]) => (
                <option key={k} value={k}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
              Ga
            </label>
            <select className="select" value={to} onChange={(e) => setTo(e.target.value)}>
              {Object.entries(currentUnits).map(([k, u]) => (
                <option key={k} value={k}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            padding: 18,
            borderRadius: 14,
            background: 'var(--bg-tertiary)',
            fontSize: '1.5rem',
            fontWeight: 800,
            color: 'var(--brand-primary)',
          }}
        >
          {val || 0} {currentUnits[from]?.name} ={' '}
          {result.toLocaleString('uz-UZ', { maximumFractionDigits: 4 })} {currentUnits[to]?.name}
        </div>
      </div>
    </div>
  );
}
