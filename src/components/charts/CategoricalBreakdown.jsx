import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { valueCounts } from '../../utils/colTypes';
import { PALETTE, plotlyTheme } from '../../theme';

export default function CategoricalBreakdown({ rows, catCols, theme, height }) {
  return (
    <div className="chart-row">
      {catCols.slice(0, 6).map((cc, i) => (
        <Block key={cc} cc={cc} rows={rows} theme={theme} height={height} idx={i} />
      ))}
    </div>
  );
}

function Block({ cc, rows, theme, height, idx }) {
  const [type, setType] = useState('Bar');
  const vc = valueCounts(rows, cc, 15);
  const baseLayout = { ...plotlyTheme(theme), height, showlegend: false };

  let data, layout = { ...baseLayout };
  if (type === 'Bar') {
    data = [{
      type: 'bar', orientation: 'h',
      x: vc.map(v => v.Count), y: vc.map(v => v.Label),
      marker: { color: vc.map((_, j) => PALETTE[j % PALETTE.length]) },
      text: vc.map(v => v.Count), textposition: 'outside',
      textfont: { color: theme.FG, size: 11 },
      hovertemplate: '<b>%{y}</b><br>Count: <b>%{x}</b><extra></extra>',
    }];
    layout.bargap = 0.22; layout.margin = { l: 10, r: 50, t: 10, b: 20 };
    layout.yaxis = { ...layout.yaxis, automargin: true };
  } else if (type === 'Donut') {
    data = [{
      type: 'pie', labels: vc.map(v => v.Label), values: vc.map(v => v.Count),
      hole: 0.5, marker: { colors: PALETTE.slice(0, vc.length), line: { color: theme.BG, width: 2 } },
      textinfo: 'label+percent', textfont: { color: theme.FG, size: 11 },
      hovertemplate: '<b>%{label}</b><br>%{value}<br>%{percent}<extra></extra>',
    }];
    layout = {
      height, paper_bgcolor: theme.BG, font: { color: theme.FG },
      margin: { t: 10, b: 10, l: 10, r: 10 },
      annotations: [{ text: `<b>${vc.reduce((a, b) => a + b.Count, 0).toLocaleString()}</b>`, x: 0.5, y: 0.5, font: { size: 20, color: theme.FG }, showarrow: false }],
      hoverlabel: baseLayout.hoverlabel,
    };
  } else {
    data = [{
      type: 'scatter', mode: 'lines+markers',
      x: vc.map(v => v.Label), y: vc.map(v => v.Count),
      line: { color: PALETTE[idx % PALETTE.length], width: 2.5 },
      marker: { size: 7, color: PALETTE[idx % PALETTE.length], line: { width: 1.5, color: 'white' } },
      fill: type === 'Area' ? 'tozeroy' : undefined,
      fillcolor: 'rgba(108,99,255,0.15)',
      hovertemplate: '<b>%{x}</b><br>Count: <b>%{y}</b><extra></extra>',
    }];
    layout.xaxis = { ...layout.xaxis, tickangle: -35, automargin: true };
  }

  return (
    <div className="card reveal">
      <div className="ct">📊 {cc}</div>
      <div className="radio-row">
        {['Bar', 'Donut', 'Line', 'Area'].map(t => (
          <button key={t} className={t === type ? 'active' : ''} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <Plot data={data} layout={layout} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />
    </div>
  );
}
