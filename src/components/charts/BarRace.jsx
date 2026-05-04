import React from 'react';
import Plot from 'react-plotly.js';
import { toDate } from '../../utils/colTypes';

export default function BarRace({ rows, primaryCat, dateCol, labels, colors, theme, height }) {
  if (!labels.length) return null;
  const cm = Object.fromEntries(labels.map((l, i) => [l, colors[i]]));

  // build period for each row
  const periods = rows.map((r, i) => {
    if (dateCol) {
      const d = toDate(r[dateCol]);
      if (d) return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }
    return `Row ${i + 1}`;
  });

  let pset = [...new Set(periods)];
  pset.sort((a, b) => {
    if (a.startsWith('Row ') && b.startsWith('Row ')) return Number(a.slice(4)) - Number(b.slice(4));
    return a.localeCompare(b);
  });
  if (pset.length > 200) pset = pset.slice(-200);

  const cum = Object.fromEntries(labels.map(l => [l, 0]));
  const frames = pset.map(ts => {
    rows.forEach((r, i) => {
      if (periods[i] === ts) {
        const v = String(r[primaryCat]);
        if (cum[v] !== undefined) cum[v]++;
      }
    });
    const sorted = [...labels].sort((a, b) => cum[a] - cum[b]);
    return {
      name: ts,
      data: [{
        type: 'bar', orientation: 'h',
        x: sorted.map(l => cum[l]), y: sorted,
        marker: { color: sorted.map(l => cm[l]) },
        text: sorted.map(l => cum[l]), textposition: 'outside',
        textfont: { color: theme.FG, size: 12 },
      }],
    };
  });

  // initial frame = final cumulative
  const initCum = Object.fromEntries(labels.map(l => [l, 0]));
  rows.forEach(r => { const v = String(r[primaryCat]); if (initCum[v] !== undefined) initCum[v]++; });
  const sortedInit = [...labels].sort((a, b) => initCum[a] - initCum[b]);
  const maxCum = Math.max(...Object.values(initCum), 1);

  const steps = pset.map(ts => ({
    args: [[ts], { frame: { duration: 300, redraw: true }, mode: 'immediate' }],
    label: ts.slice(0, 10), method: 'animate',
  }));

  return (
    <Plot
      data={[{
        type: 'bar', orientation: 'h',
        x: sortedInit.map(l => initCum[l]), y: sortedInit,
        marker: { color: sortedInit.map(l => cm[l]) },
        text: sortedInit.map(l => initCum[l]), textposition: 'outside',
        textfont: { color: theme.FG, size: 12 },
      }]}
      frames={frames}
      layout={{
        height, paper_bgcolor: theme.BG, plot_bgcolor: theme.BG,
        font: { color: theme.FG },
        xaxis: { gridcolor: theme.GRID, color: theme.FG, range: [0, maxCum * 1.25] },
        yaxis: { gridcolor: theme.GRID, color: theme.FG, automargin: true },
        bargap: 0.25, margin: { l: 10, r: 80, t: 80, b: 80 },
        updatemenus: [{
          type: 'buttons', showactive: false, y: 1.18, x: 0, xanchor: 'left',
          buttons: [
            { label: '▶  Play', method: 'animate', args: [null, { frame: { duration: 500, redraw: true }, fromcurrent: true, transition: { duration: 250, easing: 'cubic-in-out' } }] },
            { label: '⏸  Pause', method: 'animate', args: [[null], { frame: { duration: 0, redraw: false }, mode: 'immediate' }] },
          ],
          font: { color: '#fff', size: 13 }, bgcolor: theme.ACCENT, bordercolor: theme.ACCENT2,
        }],
        sliders: [{
          active: pset.length - 1, steps,
          currentvalue: { prefix: '📍 ', font: { color: theme.FG, size: 12 }, visible: true, xanchor: 'center' },
          pad: { b: 12, t: 12 }, bgcolor: theme.BG2, bordercolor: theme.BORDER, tickcolor: theme.FG,
          font: { color: theme.FG, size: 9 }, len: 0.95, x: 0.025,
        }],
      }}
      useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }}
    />
  );
}
