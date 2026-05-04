import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { toNumber } from '../../utils/colTypes';
import { PALETTE, plotlyTheme } from '../../theme';

export default function CrossAnalysis({ rows, catCols, numCols, theme, height }) {
  return (
    <div className="chart-row">
      {catCols.length >= 2 && <CrossTab rows={rows} catCols={catCols} theme={theme} height={height} />}
      {catCols.length && numCols.length && <BoxPlot rows={rows} catCols={catCols} numCols={numCols} theme={theme} height={height} />}
    </div>
  );
}

function CrossTab({ rows, catCols, theme, height }) {
  const [x, setX] = useState(catCols[0]);
  const [y, setY] = useState(catCols[1] || catCols[0]);

  const xs = [...new Set(rows.map(r => String(r[x] ?? '').slice(0, 20)))];
  const ys = [...new Set(rows.map(r => String(r[y] ?? '').slice(0, 20)))];
  const z = ys.map(yy => xs.map(xx => rows.filter(r => String(r[x] ?? '').slice(0, 20) === xx && String(r[y] ?? '').slice(0, 20) === yy).length));

  return (
    <div className="card reveal">
      <div className="ct">📦 Cross-Tab Heatmap</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        <select className="sb-input" value={x} onChange={e => setX(e.target.value)}>{catCols.map(c => <option key={c}>{c}</option>)}</select>
        <select className="sb-input" value={y} onChange={e => setY(e.target.value)}>{catCols.map(c => <option key={c}>{c}</option>)}</select>
      </div>
      <Plot
        data={[{
          type: 'heatmap', z, x: xs, y: ys,
          colorscale: [[0, theme.BG], [0.4, '#3a0ca3'], [0.7, theme.ACCENT], [1, theme.ACCENT2]],
          texttemplate: '%{z}', textfont: { size: 11, color: 'white' },
          hovertemplate: '<b>%{y}</b> × <b>%{x}</b><br>Count: <b>%{z}</b><extra></extra>',
        }]}
        layout={{ ...plotlyTheme(theme), height, xaxis: { ...plotlyTheme(theme).xaxis, tickangle: -35, automargin: true }, yaxis: { ...plotlyTheme(theme).yaxis, automargin: true } }}
        useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }}
      />
    </div>
  );
}

function BoxPlot({ rows, catCols, numCols, theme, height }) {
  const [c, setC] = useState(catCols[0]);
  const [n, setN] = useState(numCols[0]);

  const counts = new Map();
  rows.forEach(r => { const k = String(r[c]); counts.set(k, (counts.get(k) || 0) + 1); });
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(e => e[0]);

  const data = top.map((g, i) => ({
    type: 'box', name: g,
    y: rows.filter(r => String(r[c]) === g).map(r => toNumber(r[n])).filter(v => !isNaN(v)),
    marker: { color: PALETTE[i % PALETTE.length], size: 4, opacity: 0.6 },
    boxpoints: 'outliers',
  }));

  return (
    <div className="card reveal">
      <div className="ct">📊 Box Plot — Numeric by Category</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        <select className="sb-input" value={c} onChange={e => setC(e.target.value)}>{catCols.map(c => <option key={c}>{c}</option>)}</select>
        <select className="sb-input" value={n} onChange={e => setN(e.target.value)}>{numCols.map(c => <option key={c}>{c}</option>)}</select>
      </div>
      <Plot data={data} layout={{ ...plotlyTheme(theme), height, showlegend: false, xaxis: { ...plotlyTheme(theme).xaxis, tickangle: -30, automargin: true } }} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />
    </div>
  );
}
