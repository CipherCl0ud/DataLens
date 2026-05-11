import React from 'react';

export default function WarpTransition() {
  return (
    <div className="warp-container">
      {/* 🌌 High-speed star streaks could go here, but we'll focus on the cube */}
      <div className="warp-cube-wrapper">
        <div className="warp-cube">
          <div className="warp-face front"></div>
          <div className="warp-face back"></div>
          <div className="warp-face right"></div>
          <div className="warp-face left"></div>
          <div className="warp-face top"></div>
          <div className="warp-face bottom"></div>
        </div>
      </div>
      <div className="warp-flash"></div>
    </div>
  );
}