import React from 'react';
import { numericStats } from '../utils/colTypes';

export default function KpiRow({ filtered, totalRows, columns, primaryCat, cntFull, numCols }) {
  const kpis = [{ n: filtered.length.toLocaleString(), l: 'Active Rows', sub: `of ${totalRows.toLocaleString()}` }];
  
  if (primaryCat && cntFull.length) {
    kpis.push({ n: new Set(filtered.map(r => r[primaryCat])).size, l: 'Categories', sub: `Top: ${String(cntFull[0].Label).slice(0, 10)}` });
  }
  if (numCols.length) {
    const s = numericStats(filtered, numCols[0]);
    if (s) kpis.push({ n: s.mean.toFixed(1), l: 'Avg Value', sub: `σ=${s.std.toFixed(1)}` });
  }

  return (
    <div className="kpi-row">
      {kpis.slice(0, 3).map((k, i) => (
        <div key={i} className="kpi">
          <span className="kpi-l">{k.l}</span>
          <div>
            <span className="kpi-n">{k.n}</span>
            <span className="kpi-sub">{k.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}