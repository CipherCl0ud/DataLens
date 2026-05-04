import React from 'react';
import Plot from 'react-plotly.js';
import { solid3DBar } from '../../utils/solid3D';

export default function Solid3DBar({ labels, values, colors, theme, height }) {
  const { data, layout } = solid3DBar(labels, values, colors, theme, height);
  return <Plot data={data} layout={layout} useResizeHandler style={{ width: '100%', height }} config={{ displayModeBar: false }} />;
}
