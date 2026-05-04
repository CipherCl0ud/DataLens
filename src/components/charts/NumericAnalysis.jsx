import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { toNumber } from '../../utils/colTypes';
import { PALETTE, plotlyTheme } from '../../theme';

export default function NumericAnalysis({ rows, numCols, catCols, theme, height }) {
  return (
    <>
      <div className="chart-row">
        {numCols.slice(0, 4).map((nc, i) => {
          const vals = rows.map(r => toNumber(r[nc])).filter(v => !isNaN(v));
          return (
            <div key={nc} className="card reveal">
              <div className="ct">📉 {nc} Distribution</div>
              <Plot
                data={[{
                  type: 'histogram', x: vals, nbinsx: 25, opacity: 0.85,
                  marker: { color: PALETTE[i % PALETTE.length], line: { color: 'rgba(0,0,0,.2)', width: 0.5 } },
                  hovertemplate: 'Value: <b>%{x}</b><br>Count: <b>%{y}</b><extra></extra>',
                }]}
                layout={{ ...plotlyTheme(theme), height, showlegend: false, bargap: 0.05 }}
                useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }}
              />
            </div>
          );
        })}
      </div>
      {numCols.length >= 2 && <ScatterPicker rows={rows} numCols={numCols} catCols={catCols} theme={theme} height={Math.round(height * 1.1)} />}
      {numCols.length >= 3 && <CorrelationHeatmap rows={rows} numCols={numCols} theme={theme} height={Math.round(height * 0.9)} />}
    </>
  );
}

function ScatterPicker({ rows, numCols, catCols, theme, height }) {
  const [x, setX] = useState(numCols[0]);
  const [y, setY] = useState(numCols[1]);
  const [c, setC] = useState('None');

  const groups = c === 'None' ? [{ name: 'all', rows }] :
    [...new Set(rows.map(r => String(r[c])))].map(g => ({ name: g, rows: rows.filter(r => String(r[c]) === g) }));

  const data = groups.map((g, i) => ({
    type: 'scatter', mode: 'markers', name: g.name,
    x: g.rows.map(r => toNumber(r[x])),
    y: g.rows.map(r => toNumber(r[y])),
    marker: { size: 8, opacity: 0.75, color: PALETTE[i % PALETTE.length], line: { width: 0.8, color: 'rgba(255,255,255,.2)' } },
    showlegend: c !== 'None',
  }));

  return (
    <div style={{ padding: '0 1.5rem' }}>
      <div className="card reveal">
        <div className="ct">✦ Scatter — pick any two columns</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 10 }}>
          <select className="sb-input" value={x} onChange={e => setX(e.target.value)}>{numCols.map(c => <option key={c}>{c}</option>)}</select>
          <select className="sb-input" value={y} onChange={e => setY(e.target.value)}>{numCols.map(c => <option key={c}>{c}</option>)}</select>
          <select className="sb-input" value={c} onChange={e => setC(e.target.value)}>
            <option>None</option>
            {catCols.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <Plot data={data} layout={{ ...plotlyTheme(theme), height, legend: { ...plotlyTheme(theme).legend, orientation: 'h', y: 1.06, x: 0 } }} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />
      </div>
    </div>
  );
}

function CorrelationHeatmap({ rows, numCols, theme, height }) {
  function corr(a, b) {
    const n = Math.min(a.length, b.length);
    let sa = 0, sb = 0; for (let i = 0; i < n; i++) { sa += a[i]; sb += b[i]; }
    const ma = sa / n, mb = sb / n;
    let num = 0, da = 0, db = 0;
    for (let i = 0; i < n; i++) { const u = a[i] - ma, v = b[i] - mb; num += u * v; da += u * u; db += v * v; }
    return num / (Math.sqrt(da * db) || 1);
  }
  const cols = numCols.map(c => rows.map(r => toNumber(r[c])).filter(v => !isNaN(v)));
  const z = numCols.map((_, i) => numCols.map((__, j) => corr(cols[i], cols[j])));
  const text = z.map(row => row.map(v => v.toFixed(2)));

  return (
    <div style={{ padding: '0 1.5rem' }}>
      <div className="card reveal">
        <div className="ct">🔥 Correlation Heatmap</div>
        <Plot
          data={[{
            type: 'heatmap', z, x: numCols, y: numCols,
            colorscale: [[0, theme.BG], [0.25, '#3a0ca3'], [0.5, theme.ACCENT], [0.75, theme.ACCENT2], [1, '#fcbf49']],
            text, texttemplate: '%{text}', textfont: { size: 12, color: 'white' }, zmin: -1, zmax: 1,
            hovertemplate: '<b>%{y}</b> vs <b>%{x}</b><br>r=<b>%{z:.3f}</b><extra></extra>',
          }]}
          layout={{ ...plotlyTheme(theme), height, margin: { l: 10, r: 10, t: 10, b: 10 } }}
          useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }}
        />
      </div>
    </div>
  );
}
