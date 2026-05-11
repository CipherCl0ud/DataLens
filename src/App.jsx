import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import KpiRow from './components/KpiRow';
import ColumnPills from './components/ColumnPills';
import NumericSummary from './components/NumericSummary';
import DataPreview from './components/DataPreview';
import Solid3DPie from './components/charts/Solid3DPie';
import Solid3DBar from './components/charts/Solid3DBar';
import Sunburst from './components/charts/Sunburst';
import CategoricalBreakdown from './components/charts/CategoricalBreakdown';
import Scatter3D from './components/charts/Scatter3D';
import TimeSeries from './components/charts/TimeSeries';
import NumericAnalysis from './components/charts/NumericAnalysis';
import CrossAnalysis from './components/charts/CrossAnalysis';
import BarRace from './components/charts/BarRace';
import GeoMap from './components/charts/GeoMap';
import { parseFile } from './utils/parseFile';
import { classify, valueCounts } from './utils/colTypes';
import { getTheme, PALETTE } from './theme';

// Your transition components
import Landing from './components/Landing';
import WarpTransition from './components/WarpTransition';
import UploadPage from './components/UploadPage';

// ==========================================
// 1. THE MAIN APP (HANDLES THE ROUTING)
// ==========================================
export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleStartVisualizing = () => {
    setCurrentView('transitioning');
    setTimeout(() => setCurrentView('upload'), 1200);
  };

  const handleDataUploaded = (e) => {
    // Extract the file whether they dragged it or clicked to upload
    let file = null;
    if (e.dataTransfer && e.dataTransfer.files.length > 0) {
      file = e.dataTransfer.files[0];
    } else if (e.target && e.target.files.length > 0) {
      file = e.target.files[0];
    }

    if (file) {
      setUploadedFile(file);
      setCurrentView('dashboard');
    }
  };

  return (
    <>
      {currentView === 'landing' && <Landing onStart={handleStartVisualizing} />}
      {currentView === 'transitioning' && <WarpTransition />}
      {currentView === 'upload' && <UploadPage onUpload={handleDataUploaded} />}
      
      {/* We pass the uploaded file directly into the DashboardWrapper */}
      {currentView === 'dashboard' && <DashboardWrapper initialFile={uploadedFile} />}
    </>
  );
}

// ==========================================
// 2. DASHBOARD WRAPPER (HANDLES FILE PARSING)
// ==========================================
function DashboardWrapper({ initialFile }) {
  const [file, setFile] = useState(initialFile || null);
  const [parsed, setParsed] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [isDark, setIsDark] = useState(true);
  const [headerRow, setHeaderRow] = useState(0);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [chartHeight, setChartHeight] = useState(440);

  const theme = useMemo(() => getTheme(isDark), [isDark]);

  // Automatically process the file when it arrives from the UploadPage
  useEffect(() => {
    if (initialFile) {
      handleFile(initialFile);
    }
  }, [initialFile]);

  // CSS variables for theming
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--bg', theme.BG);
    r.style.setProperty('--bg2', theme.BG2);
    r.style.setProperty('--bg3', theme.BG3);
    r.style.setProperty('--border', theme.BORDER);
    r.style.setProperty('--fg', theme.FG);
    r.style.setProperty('--fg2', theme.FG2);
    r.style.setProperty('--fg3', theme.FG3);
    r.style.setProperty('--sbarbg', theme.SBARBG);
    r.style.setProperty('--accent', theme.ACCENT);
    r.style.setProperty('--accent2', theme.ACCENT2);
    r.style.setProperty('--shadow', theme.SHADOW); 
    document.body.style.background = theme.BG;
    document.body.style.color = theme.FG;
  }, [theme]);

  async function handleFile(f) {
    if (!f) return;
    setFile(f); setLoading(true); setError(null);
    try {
      const result = await parseFile(f, headerRow);
      setParsed(result);
    } catch (e) { setError(e.message); }
    setLoading(false);
  }

  function reset() { setFile(null); setParsed(null); setFilters({}); setSearch(''); }

  if (!file || !parsed) {
    return <Landing onFile={handleFile} loading={loading} error={error} />;
  }

  return <Dashboard
    parsed={parsed} theme={theme} isDark={isDark} setIsDark={setIsDark}
    headerRow={headerRow} setHeaderRow={async v => {
      setHeaderRow(v);
      if (file) { setLoading(true); try { setParsed(await parseFile(file, v)); } catch (e) { setError(e.message); } setLoading(false); }
    }}
    search={search} setSearch={setSearch}
    filters={filters} setFilters={setFilters}
    chartHeight={chartHeight} setChartHeight={setChartHeight}
    onReset={reset}
  />;
}

// ==========================================
// 3. MAIN DASHBOARD UI (RENDERS CHARTS)
// ==========================================
function Dashboard({ parsed, theme, isDark, setIsDark, headerRow, setHeaderRow, search, setSearch, filters, setFilters, chartHeight, setChartHeight, onReset }) {
  const { columns, rows } = parsed;
  const typeMap = useMemo(() => classify(columns, rows), [columns, rows]);
  const numCols = columns.filter(c => typeMap[c] === 'numeric');
  const catCols = columns.filter(c => typeMap[c] === 'categorical');
  const dateCols = columns.filter(c => typeMap[c] === 'date');
  const textCols = columns.filter(c => typeMap[c] === 'text');
  const latCol = columns.find(c => c.toLowerCase().includes('lat'));
  const lonCol = columns.find(c => c.toLowerCase().includes('lon') || c.toLowerCase().includes('lng'));

  // Apply filters
  const filtered = useMemo(() => {
    let out = rows;
    Object.entries(filters).forEach(([k, v]) => {
      if (k.startsWith('__num_')) {
        const col = k.slice(6);
        out = out.filter(r => {
          const n = Number(r[col]);
          return !isNaN(n) && n >= v[0] && n <= v[1];
        });
      } else if (Array.isArray(v) && v.length > 0) {
        out = out.filter(r => v.includes(String(r[k])));
      }
    });
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter(r => columns.some(c => String(r[c] ?? '').toLowerCase().includes(q)));
    }
    return out;
  }, [rows, filters, search, columns]);

  // Primary cat
  const primaryCat = useMemo(() => {
    for (const c of catCols) {
      const u = new Set(filtered.map(r => r[c])).size;
      if (u >= 2 && u <= 30) return c;
    }
    return catCols.length ? catCols.reduce((a, b) =>
      new Set(filtered.map(r => r[a])).size <= new Set(filtered.map(r => r[b])).size ? a : b
    ) : null;
  }, [catCols, filtered]);

  // 3D labels/values
  const { labels3d, values3d, colors3d, cntFull } = useMemo(() => {
    if (!primaryCat) return { labels3d: [], values3d: [], colors3d: [], cntFull: [] };
    const full = valueCounts(filtered, primaryCat);
    let arr = full.slice(0, 12);
    if (full.length > 12) {
      const other = full.slice(12).reduce((a, b) => a + b.Count, 0);
      arr = [...arr, { Label: 'Other', Count: other }];
    }
    return {
      labels3d: arr.map(a => a.Label),
      values3d: arr.map(a => a.Count),
      colors3d: arr.map((_, i) => PALETTE[i % PALETTE.length]),
      cntFull: full,
    };
  }, [filtered, primaryCat]);

  return (
    <div className={`app ${isDark ? 'dark-mode' : 'light-mode'}`}>
      {/* 🌌 Dynamic Space Background */}
      <div className="space-background">
        <div className="stars"></div>
        <div className="glow-bg"></div>
      </div>

      <Sidebar
        theme={theme} isDark={isDark} setIsDark={setIsDark}
        headerRow={headerRow} setHeaderRow={setHeaderRow}
        catCols={catCols} numCols={numCols} rows={rows}
        filters={filters} setFilters={setFilters}
        chartHeight={chartHeight} setChartHeight={setChartHeight}
        onReset={onReset}
      />
      <div className="main">
        {/* TOP BAR: Header on Left, KPIs on Right */}
        <div className="top-bar reveal r1">
          <DashboardHeader />
          <KpiRow filtered={filtered} totalRows={rows.length} columns={columns} primaryCat={primaryCat} cntFull={cntFull} numCols={numCols} dateCols={dateCols} catCols={catCols} />
        </div>

        {/* SEARCH BAR */}
        <div className="reveal r2" style={{ marginBottom: '24px' }}>
          <input className="search" placeholder="🔍 Search across all columns…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {labels3d.length > 0 && <>
          <div className="chart-row reveal r3">
            <Card title="3D Solid Pie">
              <Solid3DPie labels={labels3d} values={values3d} colors={colors3d} theme={theme} height={chartHeight} />
            </Card>
            <Card title="Sunburst Overview">
              <Sunburst rows={filtered} primaryCat={primaryCat} secCat={catCols.find(c => c !== primaryCat) || textCols[0]} cnt={cntFull.slice(0, 12)} theme={theme} height={chartHeight} />
            </Card>
          </div>
        </>}

        {catCols.length > 0 && <>
          <CategoricalBreakdown rows={filtered} catCols={catCols} theme={theme} height={chartHeight} />
        </>}

        {labels3d.length > 0 && <>
          <div className="chart-row reveal r4">
            <Card title="3D Solid Bar">
              <Solid3DBar labels={labels3d} values={values3d} colors={colors3d} theme={theme} height={chartHeight} />
            </Card>
            <Card title="3D Scatter">
              <Scatter3D rows={filtered} primaryCat={primaryCat} theme={theme} height={chartHeight} />
            </Card>
          </div>
        </>}

        {dateCols.length > 0 && <>
          <TimeSeries rows={filtered} dateCol={dateCols[0]} primaryCat={primaryCat} theme={theme} height={chartHeight} />
        </>}

        {numCols.length > 0 && <>
          <NumericAnalysis rows={filtered} numCols={numCols} catCols={catCols} theme={theme} height={chartHeight} />
        </>}

        {(catCols.length >= 2 || (catCols.length && numCols.length)) && <>
          <CrossAnalysis rows={filtered} catCols={catCols} numCols={numCols} theme={theme} height={chartHeight} />
        </>}

        {primaryCat && <>
          <Card title="Cumulative Count Racing — press ▶ Play">
            <BarRace rows={filtered} primaryCat={primaryCat} dateCol={dateCols[0]} labels={labels3d} colors={colors3d} theme={theme} height={Math.max(chartHeight, 440)} />
          </Card>
        </>}

        <Card title="Locations on Map">
          <GeoMap rows={filtered} latCol={latCol} lonCol={lonCol} primaryCat={primaryCat} theme={theme} height={chartHeight + 80} />
        </Card>

        {/* Improved Data & Export Component inside a Card */}
        <DataPreview filtered={filtered} columns={columns} fullRows={rows} />
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="card reveal">
      <div className="ct">{title}</div>
      {children}
    </div>
  );
}