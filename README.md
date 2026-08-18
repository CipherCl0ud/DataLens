# 🌌 DataLens

**See your data in three dimensions.**

DataLens is a blazing-fast, WebGL-powered data engine that transforms flat spreadsheets into stunning, interactive 3D visualizations directly in your browser. Drop in any Excel or CSV file and discover patterns you never knew existed.

![DataLens Hero](https://via.placeholder.com/1000x500/07080d/a06bff?text=DataLens+-+3D+Data+Visualization)

---

## ✨ Key Features

- **🎲 Interactive 3D Charts** — Rotate, zoom, and pan through your data. Includes 3D pies, scatter clouds, surface plots, bar races, geomaps, and more.
- **⚡ Instant Rendering** — Built with Vite and a highly optimized React engine, DataLens easily handles massive datasets (1M+ rows) without breaking a sweat. From upload to visualization in seconds.
- **🧠 Smart Auto-Detection** — Automatically analyzes your columns to classify numeric, categorical, text, and temporal data, immediately suggesting the most insightful 3D representation.
- **🎨 Premium UI/UX** — Features a state-of-the-art "Frosted Glass" interface, dynamic space backgrounds, and a cinematic "Warp Speed" transition engine.
- **🔒 Privacy First** — Your data never leaves your machine. All parsing and processing happen 100% locally in your browser — perfect for sensitive financial, medical, or proprietary data.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18 |
| **Build Tool** | Vite |
| **Styling** | Pure CSS (Custom Properties, Glassmorphism, CSS Animations) |
| **Data Parsing** | Advanced local CSV/XLSX parsing utilities |
| **Charting Engine** | Custom 3D components (`Scatter3D`, `Solid3DPie`, `Sunburst`, `GeoMap`, etc.) |

---

## 🚀 Getting Started

To run DataLens locally on your machine, follow these steps.

### Prerequisites

- **Node.js**: version **18.18+ or 20+** required (needed for Vite's cryptographic functions).

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/datalens.git
   cd datalens
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:** Navigate to `http://localhost:5173` to launch the app.

---

## 📊 Usage

1. **Launch** — Open the app and click **Start Visualizing**. Enjoy the warp speed transition!
2. **Upload** — Drag and drop any `.csv`, `.xls`, or `.xlsx` file into the glowing data dropzone.
3. **Explore** — Use the liquid glass sidebar to filter your data, toggle themes, change header rows, or search across columns.
4. **Interact** — Click, drag, and scroll on any chart to explore your data in full 3D space.

---

## 🗺️ Roadmap (Future Goals)

DataLens is actively evolving. Here's what's planned for future releases:

- [ ] **Smart AI Summaries** — LLM integration to automatically read charts and generate plain-text insights (e.g., *"Revenue peaked in Q3"*).
- [ ] **Pro User Dashboard** — A customizable grid system allowing users to drag, drop, resize, and remove specific charts to build their perfect view.
- [ ] **Live Connections** — Paste a Google Sheets link or connect an API to fetch and update data in real-time without manual uploads.
- [ ] **Deep Cross-Filtering** — Clicking a data point in one 3D chart dynamically filters all other charts on the screen simultaneously.
- [ ] **Multiplayer & Backend** — Firebase/Supabase integration to save dashboards and generate read-only sharing links for clients and teams.
- [ ] **Theater Mode** — A presentation view to hide UI elements and export the entire dashboard as a high-res PDF or image.

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

*Crafted for people who love their data.* 🌌

</div>
