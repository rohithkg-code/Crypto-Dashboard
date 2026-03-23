import React from 'react';
import './CoinTable.css';
import { useCrypto } from '../context/CryptoContext';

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

const SORT_COLUMNS = [
  { key: 'market_cap_rank', label: '#' },
  { key: 'name', label: 'Coin', sortable: false },
  { key: 'current_price', label: 'Price' },
  { key: 'price_change_percentage_24h', label: '24h %' },
  { key: 'total_volume', label: 'Volume (24h)' },
  { key: 'market_cap', label: 'Market Cap' },
];

function SortIcon({ active, direction }) {
  return (
    <span className={`sort-icon ${active ? 'active' : ''}`}>
      {active ? (direction === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="skeleton-row">
      <td><div className="skeleton" style={{ width: 24, height: 16 }} /></td>
      <td>
        <div className="coin-cell">
          <div className="skeleton" style={{ width: 32, height: 32, borderRadius: '50%' }} />
          <div>
            <div className="skeleton" style={{ width: 80, height: 14, marginBottom: 4 }} />
            <div className="skeleton" style={{ width: 40, height: 11 }} />
          </div>
        </div>
      </td>
      {[...Array(4)].map((_, i) => (
        <td key={i}><div className="skeleton" style={{ width: 70, height: 14 }} /></td>
      ))}
      <td><div className="skeleton" style={{ width: 32, height: 32, borderRadius: 8 }} /></td>
    </tr>
  );
}

export default function CoinTable() {
  const { sortedCoins, loading, error, sortConfig, handleSort, toggleFavorite, isFavorite, setSelectedCoin, searchQuery } = useCrypto();

  if (error) {
    return (
      <div className="error-state fade-in">
        <div className="error-icon">⚠️</div>
        <h3>Failed to load market data</h3>
        <p>{error}</p>
        <p className="error-hint">The CoinGecko free API has rate limits. Please wait a moment and refresh.</p>
      </div>
    );
  }

  return (
    <section className="table-section fade-in">
      <div className="table-header-row">
        <h2 className="section-title" style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          Top Cryptocurrencies
          {searchQuery && <span className="search-result-badge">"{searchQuery}"</span>}
        </h2>
        <span className="coin-count">{loading ? '...' : `${sortedCoins.length} coins`}</span>
      </div>

      <div className="table-wrapper">
        <table className="coin-table">
          <thead>
            <tr>
              {SORT_COLUMNS.map(col => (
                <th
                  key={col.key}
                  className={`${col.sortable === false ? '' : 'sortable'} ${sortConfig.key === col.key ? 'sorted' : ''}`}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                >
                  {col.label}
                  {col.sortable !== false && (
                    <SortIcon active={sortConfig.key === col.key} direction={sortConfig.direction} />
                  )}
                </th>
              ))}
              <th className="th-actions">★</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(10)].map((_, i) => <SkeletonRow key={i} />)
            ) : sortedCoins.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-state">
                  <div className="empty-icon">🔍</div>
                  <p>No coins found for "<strong>{searchQuery}</strong>"</p>
                </td>
              </tr>
            ) : (
              sortedCoins.map((coin, i) => {
                const pct = coin.price_change_percentage_24h ?? 0;
                const isPos = pct >= 0;
                const fav = isFavorite(coin.id);

                return (
                  <tr
                    key={coin.id}
                    className="coin-row fade-in"
                    style={{ animationDelay: `${i * 0.03}s` }}
                    onClick={() => setSelectedCoin(coin)}
                  >
                    <td className="td-rank">{coin.market_cap_rank}</td>
                    <td>
                      <div className="coin-cell">
                        <img src={coin.image} alt={coin.name} width="36" height="36" loading="lazy" />
                        <div className="coin-info">
                          <span className="coin-name">{coin.name}</span>
                          <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
                        </div>
                      </div>
                    </td>
                    <td className="td-price">{formatPrice(coin.current_price)}</td>
                    <td>
                      <span className={`badge ${isPos ? 'positive' : 'negative'}`}>
                        {isPos ? '▲' : '▼'} {Math.abs(pct).toFixed(2)}%
                      </span>
                    </td>
                    <td className="td-muted">{formatLarge(coin.total_volume)}</td>
                    <td className="td-muted">{formatLarge(coin.market_cap)}</td>
                    <td>
                      <button
                        className={`fav-btn ${fav ? 'active' : ''}`}
                        onClick={e => { e.stopPropagation(); toggleFavorite(coin.id); }}
                        title={fav ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <svg viewBox="0 0 24 24" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="16" height="16">
                          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.87 5.759a1 1 0 00.95.69h6.063c.969 0 1.37 1.24.588 1.81l-4.909 3.566a1 1 0 00-.364 1.118l1.87 5.759c.3.921-.755 1.688-1.54 1.118l-4.909-3.566a1 1 0 00-1.176 0l-4.909 3.566c-.784.57-1.838-.197-1.539-1.118l1.87-5.759a1 1 0 00-.364-1.118L2.58 11.186c-.783-.57-.38-1.81.588-1.81h6.063a1 1 0 00.95-.69l1.868-5.759z"/>
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
