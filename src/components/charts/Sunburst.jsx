import React from 'react';
import Plot from 'react-plotly.js';
import { PALETTE, plotlyTheme } from '../../theme';

export default function Sunburst({ rows, primaryCat, secCat, cnt, theme, height }) {
  let data;
  if (secCat && primaryCat) {
    const map = new Map();
    rows.forEach(r => {
      const a = String(r[primaryCat] ?? ''); const b = String(r[secCat] ?? '').slice(0, 30);
      if (!a || !b || a === 'null' || b === 'null') return;
      const k = a + '||' + b;
      map.set(k, (map.get(k) || 0) + 1);
    });
    const labels = [], parents = [], values = [], pCounts = new Map();
    [...map.entries()].forEach(([k, v]) => {
      const [a, b] = k.split('||');
      pCounts.set(a, (pCounts.get(a) || 0) + v);
    });
    [...pCounts.entries()].forEach(([a, v]) => { labels.push(a); parents.push(''); values.push(v); });
    [...map.entries()].forEach(([k, v]) => {
      const [a, b] = k.split('||');
      labels.push(b); parents.push(a); values.push(v);
    });
    data = [{
      type: 'sunburst', labels, parents, values,
      branchvalues: 'total',
      marker: { colors: PALETTE.slice(0, labels.length) },
      hovertemplate: '<b>%{label}</b><br>Count: <b>%{value}</b><extra></extra>',
      insidetextorientation: 'radial',
      textfont: { color: 'white', size: 12 },
    }];
  } else {
    data = [{
      type: 'sunburst',
      labels: cnt.map(c => c.Label),
      parents: cnt.map(() => ''),
      values: cnt.map(c => c.Count),
      marker: { colors: PALETTE.slice(0, cnt.length) },
      hovertemplate: '<b>%{label}</b><br>Count: <b>%{value}</b><extra></extra>',
      textfont: { color: 'white', size: 12 },
    }];
  }
  const layout = {
    height, paper_bgcolor: theme.BG, font: { color: theme.FG },
    margin: { t: 10, l: 0, r: 0, b: 10 },
    hoverlabel: plotlyTheme(theme).hoverlabel,
  };
  return <Plot data={data} layout={layout} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />;
}
