import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { toDate } from '../../utils/colTypes';
import { PALETTE, plotlyTheme } from '../../theme';

export default function TimeSeries({ rows, dateCol, primaryCat, theme, height }) {
  const [tsType, setTsType] = useState('Line');

  const monthly = new Map();
  const yearly = new Map();
  rows.forEach(r => {
    const d = toDate(r[dateCol]);
    if (!d) return;
    const m = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    monthly.set(m, (monthly.get(m) || 0) + 1);
    yearly.set(String(d.getFullYear()), (yearly.get(String(d.getFullYear())) || 0) + 1);
  });
  const months = [...monthly.keys()].sort();
  const monthCounts = months.map(m => monthly.get(m));
  const years = [...yearly.keys()].sort();
  const yearCounts = years.map(y => yearly.get(y));

  const trace = tsType === 'Bar'
    ? { type: 'bar', x: months, y: monthCounts, marker: { color: PALETTE[0] }, hovertemplate: '📅 <b>%{x}</b><br>Count: <b>%{y}</b><extra></extra>' }
    : {
      type: 'scatter', mode: 'lines+markers', x: months, y: monthCounts,
      line: { color: PALETTE[0], width: 2.5 },
      marker: { size: 7, color: PALETTE[0], line: { width: 1.5, color: 'white' } },
      fill: tsType === 'Area' ? 'tozeroy' : undefined, fillcolor: 'rgba(108,99,255,.15)',
      hovertemplate: '📅 <b>%{x}</b><br>Count: <b>%{y}</b><extra></extra>',
    };

  return (
    <>
      <div className="chart-row">
        <div className="card reveal">
          <div className="ct">📈 Records Over Time (Monthly)</div>
          <div className="radio-row">
            {['Line', 'Area', 'Bar'].map(t => (
              <button key={t} className={t === tsType ? 'active' : ''} onClick={() => setTsType(t)}>{t}</button>
            ))}
          </div>
          <Plot data={[trace]} layout={{ ...plotlyTheme(theme), height, xaxis: { ...plotlyTheme(theme).xaxis, tickangle: -45 } }} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />
        </div>
        <div className="card reveal">
          <div className="ct">📆 Records by Year</div>
          <Plot
            data={[{
              type: 'bar', x: years, y: yearCounts,
              marker: { color: years.map((_, i) => PALETTE[i % PALETTE.length]) },
              text: yearCounts, textposition: 'outside', textfont: { color: theme.FG, size: 12 },
              hovertemplate: '📅 <b>%{x}</b><br>Count: <b>%{y}</b><extra></extra>',
            }]}
            layout={{ ...plotlyTheme(theme), height, showlegend: false, bargap: 0.25 }}
            useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }}
          />
        </div>
      </div>
    </>
  );
}
