import React from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, RefreshCw } from 'lucide-react';

export default function LiveStatusBar({
  source,
  sourceUrl,
  lastUpdated,
  intervalLabel,
  refreshing,
  warning,
  error,
  onRefresh,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        className="card"
        style={{
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          background: 'var(--bg-tertiary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: '0.86rem' }}>
          <span className="badge badge-green">
            <CheckCircle2 size={13} /> Jonli API
          </span>
          {source && (
            <span>
              <strong>Manba:</strong>{' '}
              {sourceUrl ? (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--brand-primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  {source} <ExternalLink size={12} />
                </a>
              ) : (
                source
              )}
            </span>
          )}
          {lastUpdated && (
            <span style={{ color: 'var(--text-muted)' }}>
              • Yangilangan: {lastUpdated.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
          {intervalLabel && <span style={{ color: 'var(--text-muted)' }}>• {intervalLabel}</span>}
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onRefresh}
          disabled={refreshing}
        >
          <RefreshCw size={14} className={refreshing ? 'spin' : ''} />
          {refreshing ? 'Yangilanmoqda...' : 'Yangilash'}
        </button>
      </div>

      {warning && (
        <div className="demo-notice" style={{ borderColor: 'rgba(217, 119, 6, 0.4)', background: 'rgba(217, 119, 6, 0.09)' }}>
          <AlertTriangle size={18} style={{ color: 'var(--brand-gold)' }} />
          <span>{warning}</span>
        </div>
      )}

      {error && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            padding: '14px 18px',
            borderRadius: 14,
            background: 'rgba(206, 17, 38, 0.08)',
            border: '1px solid rgba(206, 17, 38, 0.3)',
            color: 'var(--brand-crimson)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRefresh}>
            Qayta urinish
          </button>
        </div>
      )}
    </div>
  );
}
