import React, { useRef, useState, useEffect } from 'react';

export default function Landing({ onFile, loading, error }) {
  const fileRef = useRef();
  const [drag, setDrag] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // File Upload Logic
  function pick() { fileRef.current?.click(); }
  function onChange(e) { const f = e.target.files?.[0]; if (f) onFile(f); }
  function onDrop(e) {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files?.[0]; if (f) onFile(f);
  }

  // Handle Scroll Progress & Reveal Animations
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      setScrollProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('in');
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Generate Cube Dots
  const renderCubeFace = (className) => {
    const dots = [];
    for (let i = 0; i < 25; i++) {
      if (Math.random() < 0.45) {
        dots.push(<div key={i} className="dot" style={{ animationDelay: `${Math.random() * 2}s` }} />);
      } else {
        dots.push(<div key={i} />);
      }
    }
    return <div className={`cube-face ${className}`}>{dots}</div>;
  };

  // Generate 3D Bars for Demo
  const heights = [40, 75, 55, 90, 65, 110, 85, 130, 100, 150, 120, 95, 70];

  return (
    <div className="landing-wrapper">
      <div className="progress" style={{ width: `${scrollProgress}%` }}></div>

      <nav className="landing-nav">
        <div className="logo">
          <div className="logo-mark"></div>
          DataLens
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#demo">Demo</a>
        </div>
        <button className="btn" onClick={pick}>Get Started</button>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="badge reveal">✨ <span>New</span> · Now supporting 1M+ row datasets</div>
          <h1 className="reveal">See your data in <span className="grad">three dimensions</span></h1>
          <p className="reveal">DataLens transforms your spreadsheets into stunning interactive 3D visualizations. Drop in any Excel or CSV file — discover patterns you never knew existed.</p>
          <div className="hero-actions reveal">
            <button className="btn" onClick={pick}>Start Visualizing — Free</button>
            <a href="#demo" className="btn btn-secondary">Watch Demo</a>
          </div>
          
          <div className="hero-visual reveal">
            <div className="cube-scene">
              {renderCubeFace('front')}
              {renderCubeFace('back')}
              {renderCubeFace('right')}
              {renderCubeFace('left')}
              {renderCubeFace('top')}
              {renderCubeFace('bottom')}
            </div>
          </div>
        </div>
      </section>

      {/* UPLOAD SECTION */}
      <section id="upload">
        <div className="container">
          <div className="upload-grid">
            <div className="reveal">
              <div className="section-label">Step 1 · Upload</div>
              <h2>Drop your file. <span className="grad">Watch it come alive.</span></h2>
              <p className="section-sub">No complicated setup. No SQL. No charts to configure manually. Just upload your spreadsheet and DataLens automatically detects columns, relationships, and the best 3D representation for your data.</p>
              <div className="file-types">
                <span className="file-tag">.xlsx</span>
                <span className="file-tag">.xls</span>
                <span className="file-tag">.csv</span>
              </div>
            </div>
            
            <div 
              className={`upload-zone reveal ${drag ? 'drag' : ''}`} 
              onClick={pick}
              onDragOver={e => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
            >
              <div className="upload-icon">📊</div>
              <h3>Drag & drop your file</h3>
              <p>or click to browse</p>
              <div className="file-types" style={{ justifyContent: 'center' }}>
                <span className="file-tag">Excel</span>
                <span className="file-tag">CSV</span>
              </div>
              <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" style={{ display: 'none' }} onChange={onChange} />
              {loading && <p style={{ marginTop: 15, color: 'var(--accent-3)' }}>Reading file…</p>}
              {error && <p style={{ marginTop: 15, color: '#ef233c' }}>❌ {error}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Features</div>
            <h2>Everything you need to <span className="grad">explore your data</span></h2>
            <p className="section-sub">Powerful tools designed to make 3D data exploration intuitive — whether you're an analyst, scientist, or just curious.</p>
          </div>
          <div className="features-grid">
            {[
              { icon: '🎲', title: 'Interactive 3D Charts', desc: 'Rotate, zoom, and pan through your data. Surface plots, scatter clouds, 3D bars, heatmaps, and more — all responsive in real time.' },
              { icon: '⚡', title: 'Instant Rendering', desc: 'WebGL-powered engine handles datasets with millions of rows without breaking a sweat. From upload to visualization in seconds.' },
              { icon: '🧠', title: 'Smart Auto-Detection', desc: 'DataLens analyzes your columns to suggest the most insightful 3D representation. No configuration required — but full control if you want it.' },
              { icon: '🎨', title: 'Custom Color Mapping', desc: 'Map any dimension to color, size, or opacity. Reveal hidden clusters and patterns that 2D charts simply can\'t show.' },
              { icon: '📤', title: 'Export & Share', desc: 'Export visualizations as interactive embeds, high-res images, or videos. Share a live link with your team in one click.' },
              { icon: '🔒', title: 'Privacy First', desc: 'Your data never leaves your browser. All processing happens locally — perfect for sensitive financial, medical, or proprietary data.' }
            ].map((f, i) => (
              <div key={i} className="feature-card reveal">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="container">
          <div className="reveal">
            <div className="section-label">How it works</div>
            <h2>From spreadsheet to <span className="grad">3D in 3 steps</span></h2>
          </div>
          <div className="steps">
            {[
              { num: 1, title: 'Upload your file', desc: 'Drag and drop any Excel or CSV file. DataLens automatically parses your data and identifies numeric, categorical, and temporal columns.' },
              { num: 2, title: 'Pick your dimensions', desc: 'Choose what goes on each axis — or let our smart suggestions guide you. Map color, size, and opacity to any column to add even more dimensions.' },
              { num: 3, title: 'Explore in 3D', desc: 'Rotate, zoom, filter, and dive into your data. Discover trends and outliers that flat charts hide. Export, share, or embed your visualization anywhere.' }
            ].map((s) => (
              <div key={s.num} className="step reveal">
                <div className="step-num">{s.num}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo">
        <div className="container">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <div className="section-label">Live Preview</div>
            <h2>This is what your <span className="grad">data could look like</span></h2>
            <p className="section-sub" style={{ margin: '0 auto 60px' }}>A small sample — real DataLens visualizations are fully interactive.</p>
          </div>
          <div className="demo-wrap reveal">
            <div className="bars-3d">
              {heights.map((h, i) => (
                <div key={i} className="bar3d" style={{ height: h + 'px', animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="cta">
        <div className="container">
          <div className="cta-box reveal">
            <h2>Ready to see your data <span className="grad">differently?</span></h2>
            <p>Join thousands of analysts, researchers, and curious minds turning flat spreadsheets into stunning 3D insights.</p>
            <div className="hero-actions">
              <button className="btn" onClick={pick}>Start Free — No Credit Card</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        © 2026 DataLens. Crafted for people who love their data.
      </footer>
    </div>
  );
}