# ScriptForge — AI YouTube Script Agent

> Paste a topic → AI researches and generates hooks, outline, and full script in 3 stages.

Built with React + Vite + Claude API (Anthropic).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up your API key
cp .env.example .env
# Edit .env and add your Anthropic API key
# Get one free at: https://console.anthropic.com/

# 3. Run locally
npm run dev
```

Open http://localhost:5173

---

## Project Structure

```
scriptforge/
├── src/
│   ├── lib/
│   │   └── claude.js          # All Claude API calls (3 stages)
│   ├── hooks/
│   │   └── usePipeline.js     # Pipeline state machine
│   ├── components/
│   │   ├── Sidebar.jsx        # Input controls
│   │   ├── Sidebar.module.css
│   │   ├── OutputPanel.jsx    # Tabs + 3 output panels
│   │   └── OutputPanel.module.css
│   ├── styles/
│   │   └── global.css         # Design tokens
│   ├── App.jsx
│   └── main.jsx
├── .env.example               # Copy this to .env
├── vite.config.js
└── index.html
```

---

## How the Pipeline Works

```
User Input
    │
    ▼
Stage 1: generateHooks()   → 5 viral hook options
    │
    ▼
Stage 2: generateOutline() → Structured video outline
    │
    ▼
Stage 3: generateScript()  → Full ready-to-record script
```

Each stage is a separate Claude API call, making it an actual agent pipeline — not just one big prompt.

---

## Deploy to Vercel

```bash
npm run build
# Push to GitHub, then import to vercel.com
# Add VITE_ANTHROPIC_API_KEY as an environment variable in Vercel dashboard
```

---

## Tech Stack

- **React 18** + **Vite** — fast dev and build
- **Claude API** (claude-sonnet-4) — all AI generation
- **CSS Modules** — scoped styles, no Tailwind dependency
- **No backend** — direct API calls from browser

---

## Portfolio Note

This project demonstrates:
- Multi-stage AI agent pipelines
- Custom React hooks for async state
- Direct Anthropic API integration
- Production-grade component architecture
