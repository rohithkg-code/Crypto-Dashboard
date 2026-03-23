import React from 'react';
import './FavoritesSection.css';
import { useCrypto } from '../context/CryptoContext';

function formatPrice(p) {
  if (!p) return '$0';
  if (p >= 1) return '$' + p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return '$' + p.toFixed(6);
}

export default function FavoritesSection() {
  const { favoriteCoins, toggleFavorite, setSelectedCoin } = useCrypto();

  if (favoriteCoins.length === 0) return null;

  return (
    <section className="favorites-section fade-in">
      <h2 className="section-title">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.87 5.759a1 1 0 00.95.69h6.063c.969 0 1.37 1.24.588 1.81l-4.909 3.566a1 1 0 00-.364 1.118l1.87 5.759c.3.921-.755 1.688-1.54 1.118l-4.909-3.566a1 1 0 00-1.176 0l-4.909 3.566c-.784.57-1.838-.197-1.539-1.118l1.87-5.759a1 1 0 00-.364-1.118L2.58 11.186c-.783-.57-.38-1.81.588-1.81h6.063a1 1 0 00.95-.69l1.868-5.759z"/>
        </svg>
        Favorites
        <span className="fav-count">{favoriteCoins.length}</span>
      </h2>
      <div className="favorites-grid">
        {favoriteCoins.map((coin, i) => {
          const isPos = (coin.price_change_percentage_24h ?? 0) >= 0;
          return (
            <div
              key={coin.id}
              className="fav-card fade-in"
              style={{ animationDelay: `${i * 0.05}s` }}
              onClick={() => setSelectedCoin(coin)}
            >
              <div className="fav-card-top">
                <img src={coin.image} alt={coin.name} width="32" height="32" loading="lazy" />
                <div>
                  <div className="fav-name">{coin.name}</div>
                  <div className="fav-symbol">{coin.symbol.toUpperCase()}</div>
                </div>
                <button
                  className="fav-remove-btn"
                  onClick={e => { e.stopPropagation(); toggleFavorite(coin.id); }}
                  title="Remove from favorites"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.87 5.759a1 1 0 00.95.69h6.063c.969 0 1.37 1.24.588 1.81l-4.909 3.566a1 1 0 00-.364 1.118l1.87 5.759c.3.921-.755 1.688-1.54 1.118l-4.909-3.566a1 1 0 00-1.176 0l-4.909 3.566c-.784.57-1.838-.197-1.539-1.118l1.87-5.759a1 1 0 00-.364-1.118L2.58 11.186c-.783-.57-.38-1.81.588-1.81h6.063a1 1 0 00.95-.69l1.868-5.759z"/>
                  </svg>
                </button>
              </div>
              <div className="fav-price">{formatPrice(coin.current_price)}</div>
              <div className={`badge ${isPos ? 'positive' : 'negative'}`}>
                {isPos ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h ?? 0).toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
