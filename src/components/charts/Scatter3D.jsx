import React from 'react';
import Plot from 'react-plotly.js';
import { PALETTE } from '../../theme';

export default function Scatter3D({ rows, primaryCat, theme, height }) {
  const groups = [...new Set(rows.map(r => String(r[primaryCat])))].slice(0, 15);
  const counts = new Map();
  rows.forEach(r => {
    const k = String(r[primaryCat]);
    counts.set(k, (counts.get(k) || 0) + 1);
  });

  const data = groups.map((g, i) => {
    const subset = rows.map((r, idx) => ({ r, idx })).filter(({ r }) => String(r[primaryCat]) === g);
    return {
      type: 'scatter3d', mode: 'markers', name: g,
      x: subset.map(({ idx }) => groups.indexOf(g) + (Math.sin(idx * 9301 + 49297) % 1) * 0.4),
      y: subset.map(({ idx }) => idx),
      z: subset.map(() => counts.get(g)),
      marker: { size: 5, color: PALETTE[i % PALETTE.length], opacity: 0.85, line: { width: 0.3, color: 'rgba(255,255,255,.1)' } },
      hovertemplate: `<b>${g}</b><br>Total: <b>%{z}</b><extra></extra>`,
    };
  });

  const layout = {
    height, paper_bgcolor: theme.BG, font: { color: theme.FG },
    scene: {
      xaxis: { backgroundcolor: theme.BG2, gridcolor: theme.GRID, color: theme.FG, showbackground: true, title: { text: 'Group', font: { color: theme.FG, size: 10 } }, tickfont: { color: theme.FG, size: 9 } },
      yaxis: { backgroundcolor: theme.BG2, gridcolor: theme.GRID, color: theme.FG, showbackground: true, title: { text: 'Row #', font: { color: theme.FG, size: 10 } }, tickfont: { color: theme.FG, size: 9 } },
      zaxis: { backgroundcolor: theme.BG2, gridcolor: theme.GRID, color: theme.FG, showbackground: true, title: { text: 'Count', font: { color: theme.FG, size: 10 } }, tickfont: { color: theme.FG, size: 9 } },
      bgcolor: theme.BG,
    },
    legend: { bgcolor: theme.BG2, bordercolor: theme.BORDER, borderwidth: 1, font: { color: theme.FG, size: 10 } },
    margin: { t: 10, b: 10, l: 10, r: 10 },
  };

  return <Plot data={data} layout={layout} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />;
}
