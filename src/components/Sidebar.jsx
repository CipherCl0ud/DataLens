import React from 'react';

export default function Sidebar({ theme, isDark, setIsDark, headerRow, setHeaderRow, catCols, numCols, rows, filters, setFilters, chartHeight, setChartHeight, onReset }) {
  function setFilter(k, v) { setFilters(f => ({ ...f, [k]: v })); }

  return (
    <aside className="sidebar">
      <h2>◈ DataLens</h2>
      <div className="sb-row">
        <button className={`sb-btn ${isDark ? 'active' : ''}`} onClick={() => setIsDark(true)}>🌙 Dark</button>
        <button className={`sb-btn ${!isDark ? 'active' : ''}`} onClick={() => setIsDark(false)}>☀️ Light</button>
      </div>
      <button className="sb-btn" style={{ width: '100%', marginTop: 10 }} onClick={onReset}>← Back to Home</button>

      <div className="sb-label">⚙️ Data Settings</div>
      <input className="sb-input" type="number" min="0" value={headerRow} onChange={e => setHeaderRow(Number(e.target.value))} />
      <p style={{ fontSize: '.7rem', color: theme.FG3, marginTop: 4 }}>Header row index</p>

      {catCols.length > 0 && <>
        <div className="sb-label">🗂️ Categories</div>
        {catCols.slice(0, 5).map(cc => {
          const opts = [...new Set(rows.map(r => String(r[cc])).filter(v => v && v !== 'null' && v !== 'undefined'))].sort();
          if (opts.length > 50) return null;
          const sel = filters[cc] ?? opts;
          return (
            <details key={cc} style={{ marginBottom: 8 }}>
              <summary style={{ fontSize: '.85rem', color: theme.FG2, cursor: 'pointer', padding: '6px 0' }}>
                {cc} ({sel.length}/{opts.length})
              </summary>
              <div className="sb-multi">
                {opts.map(o => (
                  <label key={o} className="sb-checkbox">
                    <input type="checkbox" checked={sel.includes(o)} onChange={e => {
                      const newSel = e.target.checked ? [...sel, o] : sel.filter(x => x !== o);
                      setFilter(cc, newSel);
                    }} />
                    <span style={{ fontSize: '.78rem' }}>{o.length > 22 ? o.slice(0, 22) + '…' : o}</span>
                  </label>
                ))}
              </div>
            </details>
          );
        })}
      </>}

      {numCols.length > 0 && <>
        <div className="sb-label">🔢 Numeric Range</div>
        {numCols.slice(0, 2).map(nc => {
          const vals = rows.map(r => Number(r[nc])).filter(x => !isNaN(x));
          if (!vals.length) return null;
          const mn = Math.min(...vals), mx = Math.max(...vals);
          if (mn >= mx) return null;
          const cur = filters[`__num_${nc}`] ?? [mn, mx];
          return (
            <div key={nc} style={{ marginBottom: 12 }}>
              <p style={{ fontSize: '.78rem', color: theme.FG2 }}>{nc}</p>
              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <input className="sb-input" type="number" value={cur[0]} onChange={e => setFilter(`__num_${nc}`, [Number(e.target.value), cur[1]])} />
                <input className="sb-input" type="number" value={cur[1]} onChange={e => setFilter(`__num_${nc}`, [cur[0], Number(e.target.value)])} />
              </div>
            </div>
          );
        })}
      </>}

      <div className="sb-label">📐 Display</div>
      <p style={{ fontSize: '.78rem', color: theme.FG2 }}>Chart height: {chartHeight}px</p>
      <input type="range" min="360" max="700" step="10" value={chartHeight} onChange={e => setChartHeight(Number(e.target.value))} className="sb-slider" />
    </aside>
  );
}
