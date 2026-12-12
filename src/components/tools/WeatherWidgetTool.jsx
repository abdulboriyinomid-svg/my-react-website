import React, { useState } from 'react';
import { Cloud, CloudLightning, CloudRain, CloudSnow, CloudSun, Droplets, Loader2, MapPin, Sun, Wind } from 'lucide-react';
import { useLiveData } from '../../hooks/useLiveData';
import LiveStatusBar from '../common/LiveStatusBar';

const CITIES = [
  'Toshkent',
  'Samarqand',
  'Buxoro',
  'Xiva',
  'Urganch',
  "Farg‘ona",
  'Andijon',
  'Namangan',
  'Nukus',
  'Termiz',
  'Qarshi',
  'Navoiy',
  'Jizzax',
  'Guliston',
];

const WEATHER_TTL_MS = 30 * 60 * 1000; // 30 minutes

function WeatherIcon({ type, size = 28 }) {
  if (type === 'sun') return <Sun size={size} />;
  if (type === 'rain') return <CloudRain size={size} />;
  if (type === 'snow') return <CloudSnow size={size} />;
  if (type === 'storm') return <CloudLightning size={size} />;
  if (type === 'cloud' || type === 'fog') return <Cloud size={size} />;
  return <CloudSun size={size} />;
}

function formatDayUz(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('uz-UZ', { weekday: 'short', day: 'numeric', month: 'short' });
}

export default function WeatherWidgetTool() {
  const [city, setCity] = useState('Toshkent');
  const { data, loading, refreshing, error, warning, lastUpdated, refresh } = useLiveData(
    `/api/weather?city=${encodeURIComponent(city)}`,
    `weather_${city}`,
    WEATHER_TTL_MS,
    { autoRefreshMs: WEATHER_TTL_MS }
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <LiveStatusBar
        source={data?.source || 'Jonli ob-havo API'}
        sourceUrl={data?.sourceUrl}
        lastUpdated={lastUpdated}
        intervalLabel="Har 30 daqiqada avtomatik yangilanadi"
        refreshing={refreshing}
        warning={warning}
        error={error}
        onRefresh={refresh}
      />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {CITIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`btn btn-sm ${city === c ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setCity(c)}
          >
            <MapPin size={14} /> {c}
          </button>
        ))}
      </div>

      {loading && !data ? (
        <div className="card" style={{ padding: 48, textAlign: 'center' }}>
          <Loader2 size={32} className="spin" style={{ color: 'var(--brand-primary)', margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--text-secondary)' }}>{city} bo‘yicha jonli ob-havo yuklanmoqda...</p>
        </div>
      ) : data?.current ? (
        <div className="card" style={{ background: 'var(--gradient-hero)', color: '#fff', border: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.92 }}>
                <MapPin size={18} /> {data.city} — {data.region}
              </div>
              <div style={{ fontSize: '3.2rem', fontWeight: 800, lineHeight: 1.1, margin: '10px 0' }}>
                {data.current.temperature}°C
              </div>
              <div style={{ fontSize: '1.05rem', opacity: 0.94 }}>
                {data.current.condition} • Sezilishi: {data.current.feelsLike}°C
              </div>
            </div>

            <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
              <WeatherIcon type={data.current.icon} size={64} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Droplets size={18} /> Namlik: <strong>{data.current.humidity}%</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Wind size={18} /> Shamol: <strong>{data.current.windSpeed} km/soat</strong>
                </div>
              </div>
            </div>
          </div>

          {Array.isArray(data.forecast) && data.forecast.length > 0 && (
            <div
              style={{
                marginTop: 24,
                paddingTop: 18,
                borderTop: '1px solid rgba(255,255,255,0.2)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                gap: 10,
                textAlign: 'center',
              }}
            >
              {data.forecast.map((day) => (
                <div
                  key={day.date}
                  style={{
                    background: 'rgba(255,255,255,0.14)',
                    padding: '12px 8px',
                    borderRadius: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{formatDayUz(day.date)}</div>
                  <WeatherIcon type={day.icon} size={22} />
                  <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                    {day.tempMax}° / {day.tempMin}°
                  </div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>{day.condition}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
