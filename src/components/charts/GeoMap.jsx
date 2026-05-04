import React from 'react';
import Plot from 'react-plotly.js';
import { toNumber } from '../../utils/colTypes';
import { PALETTE } from '../../theme';

export default function GeoMap({ rows, latCol, lonCol, primaryCat, theme, height }) {
  if (!latCol || !lonCol) return <div className="info">📍 No GPS columns detected. Add `latitude` / `longitude` columns to enable the map.</div>;
  const points = rows.map(r => ({ lat: toNumber(r[latCol]), lon: toNumber(r[lonCol]), cat: primaryCat ? String(r[primaryCat]) : 'all' }))
    .filter(p => !isNaN(p.lat) && !isNaN(p.lon));
  if (!points.length) return <div className="info">📍 GPS columns found but no valid coordinates.</div>;

  const groups = [...new Set(points.map(p => p.cat))];
  const data = groups.map((g, i) => {
    const pts = points.filter(p => p.cat === g);
    return {
      type: 'scattermapbox', mode: 'markers', name: g,
      lat: pts.map(p => p.lat), lon: pts.map(p => p.lon),
      marker: { size: 12, color: PALETTE[i % PALETTE.length], opacity: 0.9 },
    };
  });

  const meanLat = points.reduce((a, p) => a + p.lat, 0) / points.length;
  const meanLon = points.reduce((a, p) => a + p.lon, 0) / points.length;

  return (
    <Plot
      data={data}
      layout={{
        height, paper_bgcolor: theme.BG, font: { color: theme.FG },
        margin: { t: 10, b: 10, l: 0, r: 0 },
        legend: { bgcolor: theme.BG2, bordercolor: theme.BORDER, font: { color: theme.FG } },
        mapbox: { style: 'carto-darkmatter', center: { lat: meanLat, lon: meanLon }, zoom: 3 },
      }}
      useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }}
    />
  );
}
