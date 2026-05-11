import React, { useState } from 'react';

export default function UploadPage({ onUpload }) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="upload-wrapper">
      {/* 🌌 Dimmed Space Background for Focus */}
      <div className="space-background upload-bg">
        <div className="stars"></div>
        <div className="glow-bg"></div>
      </div>

      <div className="upload-container reveal r1">
        <div 
          className={`upload-card ${isDragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => { 
            e.preventDefault(); 
            setIsDragging(false); 
            if(onUpload) onUpload(e); 
          }}
        >
          <div className="upload-dropzone">
            
            {/* 🧊 Floating Holographic Cube Icon */}
            <div className="cube-wireframe">
              <div className="cube-face front"></div>
              <div className="cube-face back"></div>
            </div>

            <h2>Drop your universe of data here.</h2>
            <p>Or click to browse your local drives. Supporting CSV, XLSX, and JSON.</p>
            
            <div className="upload-actions">
              <button className="dl-btn">Browse Files</button>
              <button className="dl-btn secondary">Load Sample Dataset</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}