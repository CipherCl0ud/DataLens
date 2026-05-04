export function solid3DPie(labels, values, colors, theme, height = 440) {
  const total = values.reduce((a, b) => a + b, 0);
  const DEPTH = 0.42, N = 60, PULL = 0.20, GAP = 0.014;
  const traces = [];
  let angle = 0;

  for (let idx = 0; idx < labels.length; idx++) {
    const lab = labels[idx], val = values[idx], col = colors[idx];
    const sweep = (val / total) * 2 * Math.PI;
    if (sweep < 0.002) { angle += sweep; continue; }
    const midA = angle + sweep / 2;
    const ox = PULL * Math.cos(midA), oy = PULL * Math.sin(midA);
    const aStart = angle + GAP, aEnd = angle + sweep - GAP;
    if (aEnd <= aStart) { angle += sweep; continue; }
    const theta = [];
    for (let i = 0; i <= N; i++) theta.push(aStart + (aEnd - aStart) * i / N);
    const ax = theta.map(t => ox + Math.cos(t));
    const ay = theta.map(t => oy + Math.sin(t));
    const n = N + 1, BC = n + 1;
    const vx = [ox, ...ax, ox, ...ax];
    const vy = [oy, ...ay, oy, ...ay];
    const vz = Array(n + 1).fill(DEPTH).concat(Array(n + 1).fill(0));
    const ti = [], tj = [], tk = [];
    for (let i = 1; i < n; i++) { ti.push(0); tj.push(i); tk.push(i + 1); }
    for (let i = 1; i < n; i++) { ti.push(BC); tj.push(BC + i + 1); tk.push(BC + i); }
    for (let i = 1; i < n; i++) {
      const tc = i, tn = i + 1, bc = BC + i, bn = BC + i + 1;
      ti.push(tc, tn); tj.push(bc, bc); tk.push(tn, bn);
    }
    ti.push(0, 0); tj.push(BC, 1); tk.push(1, BC + 1);
    ti.push(0, BC); tj.push(n, BC + n); tk.push(BC + n, n);
    traces.push({
      type: 'mesh3d', x: vx, y: vy, z: vz, i: ti, j: tj, k: tk,
      color: col, opacity: 1, name: lab, showscale: false, flatshading: false,
      lighting: { ambient: 0.75, diffuse: 0.8, specular: 0.1, roughness: 0.7, fresnel: 0.02 },
      lightposition: { x: 0, y: 0, z: 300 },
      hovertemplate: `<b>${lab}</b><br>Count: <b>${val}</b><br>Share: <b>${(val / total * 100).toFixed(1)}%</b><extra></extra>`,
    });
    angle += sweep;
  }
  labels.forEach((lab, i) => {
    traces.push({
      type: 'scatter3d', x: [null], y: [null], z: [null],
      mode: 'markers', name: lab, marker: { size: 10, color: colors[i] }, showlegend: true,
    });
  });

  return {
    data: traces,
    layout: {
      height, paper_bgcolor: theme.BG,
      scene: {
        xaxis: { visible: false }, yaxis: { visible: false },
        zaxis: { visible: false, range: [-0.1, DEPTH + 0.2] },
        bgcolor: theme.BG,
        camera: { eye: { x: 1.5, y: 1.5, z: 1.1 }, up: { x: 0, y: 0, z: 1 } },
        aspectmode: 'manual', aspectratio: { x: 1.2, y: 1.2, z: 0.32 },
      },
      font: { color: theme.FG },
      showlegend: true,
      legend: { bgcolor: theme.BG2, bordercolor: theme.BORDER, borderwidth: 1, font: { color: theme.FG, size: 11 }, x: 1, y: 0.5 },
      margin: { t: 10, b: 10, l: 10, r: 10 },
      hoverlabel: { bgcolor: theme.BG2, font: { color: theme.FG, size: 13 }, bordercolor: theme.ACCENT },
    }
  };
}

export function solid3DBar(labels, values, colors, theme, height = 440) {
  const W = 0.6, maxV = Math.max(...values, 1);
  const FI = [0, 0, 1, 1, 0, 0, 3, 3, 0, 0, 4, 4];
  const FJ = [1, 2, 5, 6, 4, 5, 7, 6, 3, 7, 5, 6];
  const FK = [2, 3, 6, 7, 5, 1, 6, 2, 7, 4, 6, 7];
  const traces = [];

  labels.forEach((name, bi) => {
    const val = values[bi], col = colors[bi];
    const x0 = bi - W / 2, x1 = bi + W / 2;
    const y0 = -W / 2, y1 = W / 2;
    const z0 = 0, z1 = Math.max(val, 0.001);
    const vx = [x0, x1, x1, x0, x0, x1, x1, x0];
    const vy = [y0, y0, y1, y1, y0, y0, y1, y1];
    const vz = [z0, z0, z0, z0, z1, z1, z1, z1];
    traces.push({
      type: 'mesh3d', x: vx, y: vy, z: vz, i: FI, j: FJ, k: FK,
      color: col, opacity: 1, name, showscale: false, flatshading: false,
      lighting: { ambient: 0.75, diffuse: 0.8, specular: 0.1, roughness: 0.7, fresnel: 0.02 },
      lightposition: { x: 0, y: 0, z: 300 },
      hovertemplate: `<b>${name}</b><br>Count: <b>${val}</b><extra></extra>`,
    });
    traces.push({
      type: 'scatter3d', x: [(x0 + x1) / 2], y: [0], z: [z1 + maxV * 0.06],
      mode: 'text', text: [`<b>${val}</b>`], textfont: { color: theme.FG, size: 13 },
      showlegend: false, hoverinfo: 'skip',
    });
  });

  return {
    data: traces,
    layout: {
      height, paper_bgcolor: theme.BG, showlegend: false,
      scene: {
        xaxis: {
          tickvals: labels.map((_, i) => i), ticktext: labels,
          tickfont: { color: theme.FG, size: 10 }, gridcolor: theme.GRID, color: theme.FG,
          showbackground: true, backgroundcolor: theme.BG2, title: '', tickangle: -25,
        },
        yaxis: { visible: false, showbackground: true, backgroundcolor: theme.BG2 },
        zaxis: {
          gridcolor: theme.GRID, color: theme.FG,
          title: { text: 'Count', font: { color: theme.FG, size: 11 } },
          tickfont: { color: theme.FG, size: 11 },
          showbackground: true, backgroundcolor: theme.BG2, range: [0, maxV * 1.25],
        },
        bgcolor: theme.BG,
        camera: { eye: { x: 1.8, y: -1.6, z: 1.4 } },
        aspectmode: 'manual', aspectratio: { x: Math.max(1, labels.length * 0.15), y: 0.6, z: 1 },
      },
      font: { color: theme.FG },
      margin: { t: 10, b: 10, l: 10, r: 10 },
      hoverlabel: { bgcolor: theme.BG2, font: { color: theme.FG, size: 13 }, bordercolor: theme.ACCENT },
    }
  };
}
