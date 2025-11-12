import React from 'react';
import './Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="search-filter-section">
        <h3>Search filter</h3>
        <div className="filter-inputs">
          <div className="slider-group">
            <label>Birth year: 1880 - 1920</label>
            <div className="slider">
              <input type="range" min="1800" max="2000" value="1880" />
            </div>
          </div>
          <div className="filter-input-group">
            <label>Birth place</label>
            <input type="text" placeholder="Enter location" />
          </div>
          <button className="update-button">Update</button>
        </div>
      </div>

      <div className="filter-section">
        <h3>Filter results by</h3>
        
        <div className="filter-group">
          <div className="filter-header">
            <h4>Record Category</h4>
            <span className="toggle-icon">▼</span>
          </div>
          <div className="filter-options">
            <div className="filter-option">
              <span>All Categories</span>
            </div>
            <div className="filter-option">
              <span>Census & Voter Lists</span>
              <span className="count">436</span>
            </div>
            <div className="filter-option">
              <span>Birth, Marriage & Death</span>
              <span className="count">360</span>
            </div>
            <div className="filter-option">
              <span>Military</span>
              <span className="count">193</span>
            </div>
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-header">
            <h4>First, Middle Name on Record</h4>
            <span className="toggle-icon">▼</span>
          </div>
          <div className="filter-options">
            <div className="filter-option">
              <span>Alan. Exact, spelling, phonetic matches</span>
            </div>
            <div className="filter-option">
              <span>Allan</span>
              <span className="count">1,029</span>
            </div>
            <div className="filter-option">
              <span>Allen</span>
              <span className="count">479</span>
            </div>
            <div className="filter-option">
              <span>Alen</span>
              <span className="count">2</span>
            </div>
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-header">
            <h4>Last Name on Record</h4>
            <span className="toggle-icon">▼</span>
          </div>
          <div className="filter-options">
            <div className="filter-option">
              <span>Smith. Exact, phonetic, soundrex matches</span>
            </div>
            <div className="filter-option">
              <span>Smyth</span>
              <span className="count">241</span>
            </div>
            <div className="filter-option">
              <span>Smithe</span>
              <span className="count">131</span>
            </div>
            <div className="filter-option">
              <span>Smythe</span>
              <span className="count">89</span>
            </div>
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-header">
            <h4>Location on Record</h4>
            <span className="toggle-icon">▼</span>
          </div>
          <div className="filter-options">
            <div className="filter-option">
              <span>All Countries...</span>
            </div>
            <div className="filter-option">
              <span>United States</span>
              <span className="count">1,254</span>
            </div>
            <div className="filter-option">
              <span>California</span>
              <span className="count">209</span>
            </div>
            <div className="filter-option">
              <span>New York</span>
              <span className="count">89</span>
            </div>
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-header">
            <h4>Date on Record</h4>
            <span className="toggle-icon">▼</span>
          </div>
          <div className="filter-options">
            <div className="filter-option">
              <span>Any Year</span>
            </div>
            <div className="filter-option">
              <span>1900s</span>
              <span className="count">209</span>
            </div>
            <div className="filter-option">
              <span>No Date</span>
              <span className="count">89</span>
            </div>
          </div>
        </div>
      </div>

      <div className="shortcut-keys">
        <h4>Shortcut Keys</h4>
        <span className="toggle-icon">▼</span>
      </div>
    </aside>
  );
}

export default Sidebar;

