import React from 'react';

const cls = { numeric: 'pill-num', categorical: 'pill-cat', date: 'pill-date', text: 'pill-text' };
const icon = { numeric: '#', categorical: '≡', date: '📅', text: 'T' };

export default function ColumnPills({ typeMap }) {
  return (
    <div className="reveal r2" style={{ margin: '8px 0 14px', lineHeight: 2.4 }}>
      {Object.entries(typeMap).map(([c, t]) => (
        <span key={c} className={`pill ${cls[t]}`}>{icon[t]} {c}</span>
      ))}
    </div>
  );
}
