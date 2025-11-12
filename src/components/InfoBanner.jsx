import React from 'react';
import './InfoBanner.css';

function InfoBanner() {
  return (
    <div className="info-banner">
      <div className="info-banner-content">
        <span className="info-icon">ℹ️</span>
        <span>It may take a few minutes for new results to appear in your search</span>
        <button className="close-banner">×</button>
      </div>
    </div>
  );
}

export default InfoBanner;

