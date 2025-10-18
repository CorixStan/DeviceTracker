import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>📱 DeviceTracker</h1>
        </div>
        
        <nav className="nav">
          <Link to="/" className="nav-link">
            Ana Sayfa
          </Link>
          <Link to="/tracker" className="nav-link">
            DeviceTracker
          </Link>
          <Link to="/download" className="nav-link">
            İndir
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
