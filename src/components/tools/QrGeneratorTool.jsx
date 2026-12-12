import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode } from 'lucide-react';

export default function QrGeneratorTool() {
  const [text, setText] = useState('https://myuzbekistan.uz');
  const [fgColor, setFgColor] = useState('#0052a3');
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    let active = true;
    const content = text.trim() || 'https://lex.uz';
    QRCode.toDataURL(content, {
      width: 300,
      margin: 2,
      color: {
        dark: fgColor,
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [text, fgColor]);

  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.9rem', marginBottom: 6 }}>
            Matn, havola (URL) yoki telefon raqam kiriting
          </label>
          <textarea
            className="textarea"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Masalan: https://lex.uz yoki +998901234567"
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.9rem', marginBottom: 8 }}>
            QR-kod rangi
          </label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {['#0052a3', '#0b1f3a', '#0099b5', '#1eb53a'].map((clr) => (
              <button
                key={clr}
                type="button"
                onClick={() => setFgColor(clr)}
                aria-label={`Rang ${clr}`}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: clr,
                  border: fgColor === clr ? '3px solid var(--text-primary)' : '2px solid var(--border-color)',
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setText('https://lex.uz')}>
            Lex.uz
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setText('https://my.gov.uz')}>
            My.gov.uz
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setText('tel:+998711008')}>
            Tel: 1008
          </button>
        </div>
      </div>

      <div
        className="card"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}
      >
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt="Yaratilgan QR-kod"
            style={{ width: 240, height: 240, borderRadius: 16, border: '1px solid var(--border-color)' }}
          />
        ) : (
          <QrCode size={140} />
        )}

        {qrDataUrl && (
          <a href={qrDataUrl} download="myuzbekistan-qr.png" className="btn btn-primary">
            <Download size={17} /> PNG shaklida yuklab olish
          </a>
        )}
      </div>
    </div>
  );
}
