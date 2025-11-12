import React from 'react';
import './TabsSection.css';

function TabsSection() {
  return (
    <div className="tabs-section">
      <div className="tabs">
        <button className="tab active">Tree</button>
        <button className="tab">People</button>
        <button className="tab">Media</button>
        <button className="tab">Records</button>
        <button className="tab">Collections</button>
      </div>
      <div className="sort-controls">
        <span className="sort-label">Sort by:</span>
        <select className="sort-dropdown">
          <option>Best match</option>
          <option>Date</option>
          <option>Relevance</option>
        </select>
        <button className="view-toggle">⊞</button>
        <button className="view-toggle">≡</button>
      </div>
    </div>
  );
}

export default TabsSection;

