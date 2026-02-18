# Lead Manager Pro

**The Ultimate Marketing & Sales Command Center.**

Built with:
- **Frontend**: React + Vite (Fast & Optimised)
- **Styling**: TailwindCSS (Modern, Responsive)
- **Icons**: Lucide React
- **Backend**: Node.js + Fastify (High Performance)
- **Database**: SQLite (`leads.db` - Local, Zero-config)

## Features
- **Dashboard**: Real-time KPIs, Funnel Analysis, and AI Insights.
- **Pipeline**: Kanban-style drag-and-drop workflow visualization.
- **Workbench**: Powerful data grid with search, filter, and inline editing.
- **Data Mine**: Rapid data entry form for high-volume lead generation.
- **Local Database**: All data is persisted to a local SQLite file (`server/leads.db`).
- **CSV Export**: Download your data anytime.

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
Start both the Frontend (React) and Backend (Fastify) with a single command:

```bash
npm run dev:all
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

## Project Structure
- `src/`: React Frontend source code.
  - `components/`: UI Components (Sidebar, Layout).
  - `pages/`: Application Views (Dashboard, Pipeline, Workbench).
- `server/`: Node.js Backend source code.
  - `index.js`: API Server entry point.
  - `db.js`: Database schema and connection.
  - `leads.db`: SQLite database file (created on first run).
