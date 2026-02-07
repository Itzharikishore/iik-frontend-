import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">🌊</div>
          <div className="logo-text">
            <h1>GenTwin</h1>
            <span className="logo-subtitle">Digital Twin Water Treatment</span>
          </div>
        </div>
      </div>
      
      <div className="header-center">
        <div className="live-indicator">
          <span className="live-dot"></span>
          <span className="live-text">LIVE</span>
        </div>
      </div>
      
      <div className="header-right">
        <div className="system-status">
          <span className="status-label">Status:</span>
          <div className="status-badge status-badge--normal">
            <span className="status-dot"></span>
            Normal
          </div>
        </div>
        
        <button className="icon-button" title="Settings">
          ⚙️
        </button>
        
        <button className="icon-button" title="Help">
          ❓
        </button>
      </div>
    </header>
  );
};

export default Header;