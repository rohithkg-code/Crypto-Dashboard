import React from 'react';
import './Header.css';
import { useCrypto } from '../context/CryptoContext';

export default function Header() {
  const { countdown, refreshing, manualRefresh, REFRESH_INTERVAL } = useCrypto();
  const progress = (countdown / REFRESH_INTERVAL) * 100;
  const circumference = 2 * Math.PI * 14;
  const dashoffset = circumference * (1 - progress / 100);

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-icon">
            <svg viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="url(#logoGrad)"/>
              <path d="M10 16c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6-6-2.69-6-6z" fill="white" opacity="0.2"/>
              <path d="M16 10v6l4 2" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stopColor="#6366f1"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-main">CryptoTrack</span>
            <span className="logo-sub">Live Market Data</span>
          </div>
        </div>

        <div className="header-right">
          <div className="live-badge">
            <span className="live-dot"></span>
            <span>LIVE</span>
          </div>

          <button
            className={`refresh-btn ${refreshing ? 'refreshing' : ''}`}
            onClick={manualRefresh}
            title="Refresh now"
          >
            <svg className={`refresh-icon ${refreshing ? 'spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {!refreshing && (
              <svg className="countdown-ring" viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="14" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
                <circle
                  cx="16" cy="16" r="14"
                  fill="none"
                  stroke="var(--accent-light)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashoffset}
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
            )}
            <span className="countdown-label">{refreshing ? '...' : `${countdown}s`}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
