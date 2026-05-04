import React from 'react';
import Plot from 'react-plotly.js';
import { solid3DPie } from '../../utils/solid3D';

export default function Solid3DPie({ labels, values, colors, theme, height }) {
  const { data, layout } = solid3DPie(labels, values, colors, theme, height);
  return <Plot data={data} layout={layout} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />;
}
