import React from 'react';
import './App.css';
import { CryptoProvider } from './context/CryptoContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FavoritesSection from './components/FavoritesSection';
import CoinTable from './components/CoinTable';
import CoinDetail from './components/CoinDetail';
import { useCrypto } from './context/CryptoContext';

function Dashboard() {
  const { selectedCoin, setSelectedCoin } = useCrypto();

  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        {selectedCoin ? (
          <CoinDetail coin={selectedCoin} onBack={() => setSelectedCoin(null)} />
        ) : (
          <>
            <div className="controls-bar">
              <SearchBar />
            </div>
            <FavoritesSection />
            <CoinTable />
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <CryptoProvider>
      <Dashboard />
    </CryptoProvider>
  );
}
