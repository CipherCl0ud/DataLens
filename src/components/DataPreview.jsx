import React from 'react';

export default function DataPreview({ filtered, columns, fullRows }) {
  function dl(rows, name) {
    const csv = [columns.join(','), ...rows.map(r => columns.map(c => {
      const v = r[c]; if (v === null || v === undefined) return '';
      const s = String(v); return s.includes(',') || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="card reveal">
      <div className="ct">
        📋 Data & Export
        <span style={{ fontSize: '0.8rem', color: 'var(--fg2)', fontWeight: 500, marginLeft: '12px' }}>
          ({filtered.length.toLocaleString()} rows · showing first 200)
        </span>
      </div>
      
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>{columns.map(c => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.slice(0, 200).map((r, i) => (
              <tr key={i}>
                {columns.map(c => (
                  <td key={c} title={String(r[c] || '')}>
                    {r[c] === null || r[c] === undefined ? '' : String(r[c])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="row-2col">
        <button className="dl-btn" onClick={() => dl(filtered, 'filtered_data.csv')}>⬇ Download Filtered CSV</button>
        <button className="dl-btn" onClick={() => dl(fullRows, 'full_data.csv')}>⬇ Download Full CSV</button>
      </div>
    </div>
  );
}