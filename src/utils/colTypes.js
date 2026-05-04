export function colType(rows, col) {
  const vals = rows.map(r => r[col]).filter(v => v !== null && v !== '' && v !== undefined);
  if (vals.length === 0) return 'text';

  const numericCount = vals.filter(v => typeof v === 'number' || (!isNaN(Number(v)) && v !== true && v !== false)).length;
  if (numericCount / vals.length > 0.85) return 'numeric';

  const sample = vals.slice(0, 50).map(String);
  const dateCount = sample.filter(s => {
    const d = new Date(s);
    return !isNaN(d.getTime()) && /\d/.test(s) && s.length >= 6;
  }).length;
  if (dateCount / sample.length > 0.7) return 'date';

  const uniq = new Set(vals.map(String)).size;
  if (uniq <= 100 && (uniq <= 20 || vals.length <= 50 || uniq / vals.length < 0.9)) return 'categorical';
  return 'text';
}

export function classify(columns, rows) {
  const map = {};
  columns.forEach(c => { map[c] = colType(rows, c); });
  return map;
}

export function toNumber(v) {
  if (v === null || v === undefined || v === '') return NaN;
  if (typeof v === 'number') return v;
  const n = Number(String(v).replace(/,/g, ''));
  return isNaN(n) ? NaN : n;
}

export function toDate(v) {
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
}

export function valueCounts(rows, col, top = null) {
  const counts = new Map();
  rows.forEach(r => {
    const v = r[col];
    if (v === null || v === undefined || v === '') return;
    const k = String(v);
    counts.set(k, (counts.get(k) || 0) + 1);
  });
  let arr = [...counts.entries()].map(([k, v]) => ({ Label: k, Count: v }));
  arr.sort((a, b) => b.Count - a.Count);
  if (top) arr = arr.slice(0, top);
  return arr;
}

export function numericStats(rows, col) {
  const v = rows.map(r => toNumber(r[col])).filter(x => !isNaN(x));
  if (!v.length) return null;
  const sorted = [...v].sort((a, b) => a - b);
  const sum = v.reduce((a, b) => a + b, 0);
  const mean = sum / v.length;
  const variance = v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length;
  return {
    mean, min: sorted[0], max: sorted[sorted.length - 1],
    median: sorted[Math.floor(sorted.length / 2)],
    std: Math.sqrt(variance), n: v.length,
  };
}
