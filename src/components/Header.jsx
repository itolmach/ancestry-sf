import React from 'react';
import './Header.css';

function Header() {
  return (
    <>
      <div className="top-bar">
        <div className="top-bar-content">
          <div className="nav-placeholder">Home Trees Search DNA Help More</div>
          <div className="user-actions">Upgrade Sign In</div>
        </div>
      </div>
      <div className="header">
        <div className="header-content">
          <div className="logo">
            <img src="/ancestry.svg" alt="Ancestry" />
          </div>
          <div className="search-bars">
            <div className="search-field">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Richard Smith" />
              <span className="dropdown-icon">▼</span>
            </div>
            <div className="search-field">
              <span className="location-icon">📍</span>
              <input type="text" placeholder="New York" />
              <span className="dropdown-icon">▼</span>
            </div>
            <div className="search-field">
              <span className="calendar-icon">📅</span>
              <input type="text" placeholder="1920" />
              <span className="dropdown-icon">▼</span>
            </div>
          </div>
          <button className="search-button">Search</button>
        </div>
        <div className="active-filters">
          <div className="filter-chip">
            1910
            <span className="remove-filter">×</span>
          </div>
          <div className="filter-chip">
            Santa Clara, CA, USA
            <span className="remove-filter">×</span>
          </div>
          <div className="filter-chip">
            Jon Adam
            <span className="remove-filter">×</span>
          </div>
          <div className="filter-chip">
            "Lawyer"
            <span className="remove-filter">×</span>
          </div>
          <button className="clear-all">Clear All</button>
        </div>
      </div>
    </>
  );
}

export default Header;

