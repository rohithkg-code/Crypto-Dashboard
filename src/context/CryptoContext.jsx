import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const CryptoContext = createContext(null);

const API_BASE = 'https://api.coingecko.com/api/v3';
const REFRESH_INTERVAL = 60; // seconds

export function CryptoProvider({ children }) {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'market_cap', direction: 'desc' });
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('crypto_favorites') || '[]'); }
    catch { return []; }
  });
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL);
  const [refreshing, setRefreshing] = useState(false);
  const timerRef = useRef(null);
  const countdownRef = useRef(null);

  const fetchCoins = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    setError(null);
    try {
      const res = await fetch(
        `${API_BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false&price_change_percentage=24h,7d,30d`
      );
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = await res.json();
      setCoins(data);
    } catch (e) {
      setError(e.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const startCountdown = useCallback(() => {
    setCountdown(REFRESH_INTERVAL);
    clearInterval(countdownRef.current);
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) { clearInterval(countdownRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    fetchCoins();
    startCountdown();
    timerRef.current = setInterval(() => {
      fetchCoins(true);
      startCountdown();
    }, REFRESH_INTERVAL * 1000);
    return () => {
      clearInterval(timerRef.current);
      clearInterval(countdownRef.current);
    };
  }, [fetchCoins, startCountdown]);

  useEffect(() => {
    localStorage.setItem('crypto_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((coinId) => {
    setFavorites(prev =>
      prev.includes(coinId) ? prev.filter(id => id !== coinId) : [...prev, coinId]
    );
  }, []);

  const isFavorite = useCallback((coinId) => favorites.includes(coinId), [favorites]);

  const manualRefresh = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(countdownRef.current);
    fetchCoins(true);
    startCountdown();
    timerRef.current = setInterval(() => {
      fetchCoins(true);
      startCountdown();
    }, REFRESH_INTERVAL * 1000);
  }, [fetchCoins, startCountdown]);

  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  }, []);

  const filteredCoins = coins.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedCoins = [...filteredCoins].sort((a, b) => {
    const valA = a[sortConfig.key] ?? 0;
    const valB = b[sortConfig.key] ?? 0;
    return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
  });

  const favoriteCoins = coins.filter(c => favorites.includes(c.id));

  return (
    <CryptoContext.Provider value={{
      coins,
      sortedCoins,
      favoriteCoins,
      loading,
      error,
      searchQuery,
      setSearchQuery,
      sortConfig,
      handleSort,
      favorites,
      toggleFavorite,
      isFavorite,
      selectedCoin,
      setSelectedCoin,
      countdown,
      refreshing,
      manualRefresh,
      REFRESH_INTERVAL,
    }}>
      {children}
    </CryptoContext.Provider>
  );
}

export function useCrypto() {
  const ctx = useContext(CryptoContext);
  if (!ctx) throw new Error('useCrypto must be used within CryptoProvider');
  return ctx;
}
