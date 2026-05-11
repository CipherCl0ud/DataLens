export const PALETTE = [
  "#ff4b4b", "#06d6a0", "#118ab2", "#fca311", "#8338ec", 
  "#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#073b4c"
];

export function getTheme(isDark) {
  if (isDark) {
    // Voltrex-style Dark Mode
    return {
      isDark: true,
      BG: "#0b0914",
      BG2: "rgba(22, 18, 36, 0.6)", // Translucent glass card
      BG3: "#1e1833", 
      BORDER: "rgba(255, 255, 255, 0.06)", 
      FG: "#ffffff", 
      FG2: "#a19bb3", 
      FG3: "#6c6580", 
      GRID: "rgba(255, 255, 255, 0.04)",
      SBARBG: "rgba(22, 18, 36, 0.5)", // Translucent sidebar
      ACCENT: "#ef476f", 
      ACCENT2: "#06d6a0", 
      SHADOW: "0 8px 32px rgba(0, 0, 0, 0.4)",
    };
  }
  // Valora-style Light Mode
  return {
    isDark: false,
    BG: "#f4f7fa", 
    BG2: "rgba(255, 255, 255, 0.25)", // <-- Increased transparency (was 0.6)
    BG3: "#f8f9fb", 
    BORDER: "rgba(0, 0, 0, 0.08)",    // <-- Slightly darker border to keep card edges visible
    FG: "#111827", 
    FG2: "#6b7280", 
    FG3: "#9ca3af", 
    GRID: "rgba(0, 0, 0, 0.04)",
    SBARBG: "rgba(255, 255, 255, 0.2)", // <-- Increased transparency (was 0.5)
    ACCENT: "#118ab2", 
    ACCENT2: "#fca311", 
    SHADOW: "0 10px 40px rgba(0, 0, 0, 0.04), 0 2px 10px rgba(0, 0, 0, 0.01)",
  };
}

export function plotlyTheme(theme) {
  return {
    paper_bgcolor: 'rgba(0,0,0,0)', 
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { color: theme.FG, family: "Inter, sans-serif" },
    legend: {
      bgcolor: theme.BG2, bordercolor: theme.BORDER, borderwidth: 1,
      font: { color: theme.FG2, size: 11 }
    },
    xaxis: { gridcolor: theme.GRID, zerolinecolor: theme.GRID, tickfont: { color: theme.FG3, size: 11 } },
    yaxis: { gridcolor: theme.GRID, zerolinecolor: theme.GRID, tickfont: { color: theme.FG3, size: 11 } },
    margin: { t: 20, b: 30, l: 10, r: 10 },
    hoverlabel: { bgcolor: theme.BG3, font: { size: 13, color: theme.FG }, bordercolor: theme.BORDER },
  };
}