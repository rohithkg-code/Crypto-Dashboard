import React, { useState, useEffect } from 'react';
import './CoinDetail.css';
import { useCrypto } from '../context/CryptoContext';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart
} from 'recharts';

const API_BASE = 'https://api.coingecko.com/api/v3';

function formatPrice(p) {
  if (!p) return '$0';
  if (p >= 1000) return '$' + p.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (p >= 1) return '$' + p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return '$' + p.toFixed(6);
}

function formatLarge(n) {
  if (!n) return 'N/A';
  if (n >= 1e12) return '$' + (n / 1e12).toFixed(2) + 'T';
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
  return '$' + n.toLocaleString('en-US');
}

function PctBadge({ value, label }) {
  if (value == null) return <div className="stat-item"><span className="stat-label">{label}</span><span className="stat-value neutral">N/A</span></div>;
  const isPos = value >= 0;
  return (
    <div className="stat-item">
      <span className="stat-label">{label}</span>
      <span className={`stat-value ${isPos ? 'positive' : 'negative'}`}>
        {isPos ? '▲' : '▼'} {Math.abs(value).toFixed(2)}%
      </span>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="tooltip-date">{label}</div>
        <div className="tooltip-price">{formatPrice(payload[0].value)}</div>
      </div>
    );
  }
  return null;
}

export default function CoinDetail({ coin, onBack }) {
  const { toggleFavorite, isFavorite } = useCrypto();
  const [chartData, setChartData] = useState([]);
  const [chartLoading, setChartLoading] = useState(true);
  const [chartError, setChartError] = useState(null);
  const [days, setDays] = useState(7);

  const fav = isFavorite(coin.id);
  const pct24 = coin.price_change_percentage_24h ?? coin.price_change_percentage_24h_in_currency ?? 0;
  const pct7 = coin.price_change_percentage_7d_in_currency;
  const pct30 = coin.price_change_percentage_30d_in_currency;
  const isPos = pct24 >= 0;

  useEffect(() => {
    setChartLoading(true);
    setChartError(null);
    fetch(`${API_BASE}/coins/${coin.id}/market_chart?vs_currency=usd&days=${days}`)
      .then(r => { if (!r.ok) throw new Error(`API ${r.status}`); return r.json(); })
      .then(data => {
        const formatted = data.prices.map(([ts, price]) => {
          const d = new Date(ts);
          const label = days <= 1
            ? d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          return { date: label, price: +price.toFixed(6) };
        });
        // Reduce points for performance
        const step = Math.max(1, Math.floor(formatted.length / 100));
        setChartData(formatted.filter((_, i) => i % step === 0));
      })
      .catch(e => setChartError(e.message))
      .finally(() => setChartLoading(false));
  }, [coin.id, days]);

  const chartColor = isPos ? '#10b981' : '#ef4444';
  const chartColorLight = isPos ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)';

  return (
    <div className="detail-view fade-in">
      {/* Back */}
      <button className="back-btn" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
          <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Markets
      </button>

      {/* Hero */}
      <div className="detail-hero card">
        <div className="hero-left">
          <img src={coin.image} alt={coin.name} width="64" height="64" />
          <div className="hero-info">
            <div className="hero-name">{coin.name}</div>
            <div className="hero-symbol">{coin.symbol.toUpperCase()}</div>
            <span className="hero-rank">Rank #{coin.market_cap_rank}</span>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-price">{formatPrice(coin.current_price)}</div>
          <div className={`badge ${isPos ? 'positive' : 'negative'}`} style={{ fontSize: '1rem', padding: '5px 14px' }}>
            {isPos ? '▲' : '▼'} {Math.abs(pct24).toFixed(2)}% <span style={{ opacity: 0.7, fontSize: '0.75rem' }}>24h</span>
          </div>
          <button
            className={`fav-btn-large ${fav ? 'active' : ''}`}
            onClick={() => toggleFavorite(coin.id)}
          >
            <svg viewBox="0 0 24 24" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.87 5.759a1 1 0 00.95.69h6.063c.969 0 1.37 1.24.588 1.81l-4.909 3.566a1 1 0 00-.364 1.118l1.87 5.759c.3.921-.755 1.688-1.54 1.118l-4.909-3.566a1 1 0 00-1.176 0l-4.909 3.566c-.784.57-1.838-.197-1.539-1.118l1.87-5.759a1 1 0 00-.364-1.118L2.58 11.186c-.783-.57-.38-1.81.588-1.81h6.063a1 1 0 00.95-.69l1.868-5.759z"/>
            </svg>
            {fav ? 'Favorited' : 'Add to Favorites'}
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="detail-chart card">
        <div className="chart-header">
          <h3>Price Chart</h3>
          <div className="chart-tabs">
            {[1, 7, 30, 90].map(d => (
              <button key={d} className={`chart-tab ${days === d ? 'active' : ''}`} onClick={() => setDays(d)}>
                {d === 1 ? '24H' : d === 7 ? '7D' : d === 30 ? '30D' : '90D'}
              </button>
            ))}
          </div>
        </div>

        {chartLoading ? (
          <div className="chart-loading">
            <div className="chart-spinner"></div>
            <span>Loading chart data...</span>
          </div>
        ) : chartError ? (
          <div className="chart-error">⚠️ Failed to load chart: {chartError}</div>
        ) : (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#475569', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fill: '#475569', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={v => formatPrice(v)}
                  width={85}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={chartColor}
                  strokeWidth={2}
                  fill="url(#chartGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: chartColor, stroke: 'var(--bg-primary)', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {/* Price Changes */}
        <div className="stats-card card">
          <h4 className="stats-card-title">Price Changes</h4>
          <PctBadge value={pct24} label="24 Hours" />
          <PctBadge value={pct7} label="7 Days" />
          <PctBadge value={pct30} label="30 Days" />
        </div>

        {/* Market Data */}
        <div className="stats-card card">
          <h4 className="stats-card-title">Market Data</h4>
          <div className="stat-item">
            <span className="stat-label">Market Cap</span>
            <span className="stat-value">{formatLarge(coin.market_cap)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Volume (24h)</span>
            <span className="stat-value">{formatLarge(coin.total_volume)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Circulating Supply</span>
            <span className="stat-value">
              {coin.circulating_supply
                ? coin.circulating_supply.toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' ' + coin.symbol.toUpperCase()
                : 'N/A'}
            </span>
          </div>
        </div>

        {/* All-time Records */}
        <div className="stats-card card">
          <h4 className="stats-card-title">All-Time Records</h4>
          <div className="stat-item">
            <span className="stat-label">All-Time High</span>
            <span className="stat-value positive">{formatPrice(coin.ath)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">ATH Change</span>
            <span className={`stat-value ${(coin.ath_change_percentage ?? 0) >= 0 ? 'positive' : 'negative'}`}>
              {coin.ath_change_percentage?.toFixed(2)}%
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">All-Time Low</span>
            <span className="stat-value negative">{formatPrice(coin.atl)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">ATL Change</span>
            <span className={`stat-value ${(coin.atl_change_percentage ?? 0) >= 0 ? 'positive' : 'negative'}`}>
              {coin.atl_change_percentage?.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
