import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export async function parseFile(file, headerRow = 0) {
  const name = file.name.toLowerCase();
  const buf = await file.arrayBuffer();

  if (name.endsWith('.csv')) {
    const text = new TextDecoder().decode(buf);
    return parseCsv(text, headerRow);
  }
  if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
    const wb = XLSX.read(buf, { type: 'array' });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const aoa = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: null });
    return aoaToRows(aoa, headerRow);
  }
  throw new Error('Unsupported file type');
}

function parseCsv(text, headerRow) {
  const result = Papa.parse(text, { skipEmptyLines: true });
  return aoaToRows(result.data, headerRow);
}

function aoaToRows(aoa, headerRow) {
  if (!aoa || aoa.length <= headerRow) return { columns: [], rows: [] };
  const headers = (aoa[headerRow] || []).map((h, i) => (h ?? `col_${i}`).toString().trim() || `col_${i}`);
  const rows = [];
  for (let r = headerRow + 1; r < aoa.length; r++) {
    const row = aoa[r];
    if (!row || row.every(v => v === null || v === '' || v === undefined)) continue;
    const obj = {};
    headers.forEach((h, i) => {
      let v = row[i];
      if (v === undefined) v = null;
      // try numeric coercion
      if (v !== null && v !== '' && typeof v === 'string') {
        const n = Number(v.replace(/,/g, ''));
        if (!isNaN(n) && v.trim() !== '') v = n;
      }
      obj[h] = v;
    });
    rows.push(obj);
  }
  // drop empty cols
  const keep = headers.filter(h => rows.some(r => r[h] !== null && r[h] !== '' && r[h] !== undefined));
  return { columns: keep, rows: rows.map(r => Object.fromEntries(keep.map(h => [h, r[h]]))) };
}
