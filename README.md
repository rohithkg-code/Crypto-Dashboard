# 🚀 CryptoTrack — Live Cryptocurrency Dashboard

> A professional, real-time cryptocurrency price tracking dashboard built with **React + Vite**, powered by the **CoinGecko API** and **Recharts**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify)](https://steady-madeleine-09e188.netlify.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)
[![Recharts](https://img.shields.io/badge/Recharts-2-22B5BF?style=for-the-badge)](https://recharts.org)

---

## 📸 Screenshots

### Main Dashboard — Top 20 Cryptocurrencies
![Main Dashboard](docs/screenshots/main_table.png)

### Favorites & Search
![Favorites and Search](docs/screenshots/search_results.png)

### Coin Detail View — Bitcoin
![Coin Detail with Chart](docs/screenshots/coin_detail_chart.png)

### Market Stats & All-Time Records
![Stats Grid](docs/screenshots/coin_detail_stats.png)

---

## ✨ Features

| Feature | Details |
|---|---|
| 📊 **Top 20 Coins** | Live market data: logo, name, symbol, price, 24h%, volume, market cap |
| 🟢🔴 **Color Coding** | Green/red badges for positive/negative price changes |
| 🔃 **Sortable Table** | Click any column header — Price, 24h%, Volume, Market Cap |
| 🔍 **Live Search** | Filter coins by name or symbol in real time |
| ⭐ **Favorites** | Star any coin to pin it; persisted via `localStorage` |
| 📈 **Price Charts** | Interactive area chart — 24H / 7D / 30D / 90D time ranges |
| 🔄 **Auto-Refresh** | Prices update every 60 seconds with animated countdown ring |
| 💎 **Detail View** | ATH, ATL, 24h/7d/30d changes, circulating supply, market cap |
| 💀 **Skeleton Loaders** | Polished loading states while data is fetching |
| ⚠️ **Error Handling** | User-friendly error messages for API failures |
| 📱 **Responsive** | Mobile-first design, works on all screen sizes |

---

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite 6
- **Charts:** Recharts (AreaChart with gradient fill)
- **Styling:** Vanilla CSS (custom dark design system, no Tailwind)
- **API:** CoinGecko Public API v3 (no API key required)
- **State:** React Context + hooks (`useState`, `useEffect`, `useCallback`, `useRef`)
- **Persistence:** `localStorage` for favorites

---

## 📁 Project Structure

```
src/
├── context/
│   └── CryptoContext.jsx     # Global state, API calls, auto-refresh timer
├── components/
│   ├── Header.jsx/.css       # Sticky header — logo, LIVE badge, countdown ring
│   ├── SearchBar.jsx/.css    # Real-time coin search
│   ├── FavoritesSection.jsx/.css  # Pinned coins grid
│   ├── CoinTable.jsx/.css    # Sortable market table with skeletons
│   └── CoinDetail.jsx/.css   # Detail view — chart + stats grid
├── App.jsx/.css              # Root layout and view router
├── index.css                 # Design tokens, animations, utilities
└── main.jsx                  # React entry point
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/rohithkg-code/Crypto-Dashboard.git
cd Crypto-Dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder, ready to deploy.

---

## 🌐 API Reference

Uses the [CoinGecko Free API](https://www.coingecko.com/en/api) — no API key required.

| Endpoint | Purpose |
|---|---|
| `/coins/markets?vs_currency=usd&per_page=20` | Top 20 coins with market data |
| `/coins/{id}/market_chart?vs_currency=usd&days=7` | Historical price chart data |

> **Note:** The free tier has rate limits (~30 req/min). If you see API errors, wait a moment before refreshing.

---

## 🔧 Configuration

All configurable values live at the top of `src/context/CryptoContext.jsx`:

```js
const REFRESH_INTERVAL = 60; // Auto-refresh interval in seconds
const PER_PAGE = 20;          // Number of coins to display
```

---

## 📦 Deployment

### Netlify (Recommended)

This repo includes a `netlify.toml` — just connect your GitHub repo in the Netlify dashboard and it will auto-deploy.

```
Build command:  npm run build
Publish dir:    dist
```

Or drag-and-drop the `dist/` folder into [netlify.com/drop](https://app.netlify.com/drop).

### Vercel

```bash
npx vercel --prod
```

---

## 📄 License

MIT © 2026 — free to use and modify.
