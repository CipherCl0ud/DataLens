import React from 'react';
import { numericStats } from '../utils/colTypes';

export default function NumericSummary({ numCols, rows }) {
  return (
    <>
      <div className="sec s1 reveal r3">📐 Numeric Summary</div>
      <div className="stat-grid reveal r4">
        {numCols.map(nc => {
          const s = numericStats(rows, nc);
          if (!s) return null;
          return (
            <div key={nc} className="stat-box">
              <div className="stat-col">{nc}</div>
              <div className="stat-val">{s.mean.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
              <div className="stat-meta">
                min {s.min.toLocaleString(undefined, { maximumFractionDigits: 2 })} · max {s.max.toLocaleString(undefined, { maximumFractionDigits: 2 })}<br />
                median {s.median.toLocaleString(undefined, { maximumFractionDigits: 2 })} · std {s.std.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
