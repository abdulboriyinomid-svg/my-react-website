import React from 'react';

export default function UzbekistanFlag({ width = 36, height = 22, className = '' }) {
  // Accurate Republic of Uzbekistan flag proportions and 12 stars (3 + 4 + 5)
  const stars = [
    // Top row: 3 stars
    { cx: 52, cy: 6.5 },
    { cx: 61, cy: 6.5 },
    { cx: 70, cy: 6.5 },
    // Middle row: 4 stars
    { cx: 43, cy: 13 },
    { cx: 52, cy: 13 },
    { cx: 61, cy: 13 },
    { cx: 70, cy: 13 },
    // Bottom row: 5 stars
    { cx: 34, cy: 19.5 },
    { cx: 43, cy: 19.5 },
    { cx: 52, cy: 19.5 },
    { cx: 61, cy: 19.5 },
    { cx: 70, cy: 19.5 },
  ];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 150 75"
      width={width}
      height={height}
      className={className}
      aria-label="O‘zbekiston Respublikasi Davlat bayrog‘i"
      style={{ borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.18)', flexShrink: 0 }}
    >
      {/* Blue top stripe */}
      <rect x="0" y="0" width="150" height="24" fill="#0099b5" />
      {/* Red fimbriation */}
      <rect x="0" y="24" width="150" height="2" fill="#ce1126" />
      {/* White middle stripe */}
      <rect x="0" y="26" width="150" height="23" fill="#ffffff" />
      {/* Red fimbriation */}
      <rect x="0" y="49" width="150" height="2" fill="#ce1126" />
      {/* Green bottom stripe */}
      <rect x="0" y="51" width="150" height="24" fill="#1eb53a" />

      {/* Crescent moon */}
      <circle cx="21" cy="12" r="7.5" fill="#ffffff" />
      <circle cx="23.4" cy="12" r="6.2" fill="#0099b5" />

      {/* 12 five-pointed stars */}
      {stars.map((s, idx) => (
        <polygon
          key={idx}
          points="0,-2.3 0.68,-0.7 2.4,-0.7 1.0,0.4 1.5,2.1 0,1.05 -1.5,2.1 -1.0,0.4 -2.4,-0.7 -0.68,-0.7"
          fill="#ffffff"
          transform={`translate(${s.cx}, ${s.cy})`}
        />
      ))}
    </svg>
  );
}
