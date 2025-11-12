import React from 'react';
import './RecordsSection.css';

const recordsData = [
  {
    id: 1,
    name: 'Richard Smith',
    strikethrough: 'Howard',
    birth: 'California in 1921',
    spouse: '+ Jane Smith, born 1920',
    mismatch: {
      expected: 'New York, 1920',
      found: 'California in 1921'
    },
    collection: 'England, Andrews Newspaper Index Cards, 1790-1976',
    category: 'Birth, Baptism & Christnening',
  },
  {
    id: 2,
    name: 'Dick Smith',
    birth: 'New York, 1921',
    noFailed: true,
    collection: 'New York, Passenger and Crew Lists (including Castle Garden and Ellis Island), 1820-1957',
    category: 'Immigration & Emigration',
  },
  {
    id: 3,
    name: 'Richard Smith',
    strikethrough: 'Howard',
    birth: 'California in 1921',
    spouse: '+ Jane Smith, born 1920',
    mismatch: {
      expected: 'New York, 1920',
      found: 'California in 1921'
    },
    collection: 'England, Andrews Newspaper Index Cards, 1790-1976',
    category: 'Birth, Baptism & Christnening',
  },
  {
    id: 4,
    name: 'Dick Smith',
    birth: 'New York, 1921',
    spouse: '+ Jane Smith, born 1920',
    noFailed: true,
    collection: 'New York, Passenger and Crew Lists (including Castle Garden and Ellis Island), 1820-1957',
    category: 'Immigration & Emigration',
  },
];

function RecordCard({ record }) {
  return (
    <div className="record-card">
      <div className="record-image-placeholder">
        <div className="document-icon">📄</div>
      </div>
      
      {/* Column 1: Matching Search Queries */}
      <div className="record-details">
        <div className="record-column-header matching">
          <span className="status-icon">✓</span>
          Matching search queries
        </div>
        <div className="record-field">
          <span className="field-label">Name</span>
          <span className="field-value">
            <strong>{record.name}</strong>
            {record.strikethrough && (
              <span className="strikethrough"> {record.strikethrough}</span>
            )}
          </span>
        </div>
        <div className="record-field">
          <span className="field-label">Born</span>
          <span className="field-value">{record.birth}</span>
        </div>
      </div>
      
      {/* Column 2: Not Matching Search Queries */}
      <div className="record-mismatches">
        <div className="record-column-header not-matching">
          <span className="status-icon">✗</span>
          Search mismatch
        </div>
        {record.mismatch && (
          <div className="mismatch-details">
            <div className="mismatch-item">
              <div className="mismatch-label">Expected:</div>
              <div className="mismatch-value">{record.mismatch.expected}</div>
            </div>
            <div className="mismatch-item">
              <div className="mismatch-label">Found on record:</div>
              <div className="mismatch-value found">{record.mismatch.found}</div>
            </div>
          </div>
        )}
        {record.noFailed && (
          <div className="field-value" style={{ color: '#757575' }}>No failed</div>
        )}
      </div>
      
      {/* Column 3: Additional Search Queries */}
      <div className="record-additional">
        <div className="record-column-header additional">
          <span className="status-icon">+</span>
          Additional search queries
        </div>
        {record.spouse && (
          <div className="record-field">
            <span className="field-label">Spouse</span>
            <a href="#" className="field-value link">{record.spouse}</a>
          </div>
        )}
      </div>
      
      <div className="record-footer">
        <button className="view-record-button">View record</button>
        <div className="collection-info">
          <span className="tree-icon">🌳</span>
          <span>Found in <a href="#" className="link">{record.collection}</a></span>
        </div>
        <div className="category-info">
          <span className="tree-icon">🌳</span>
          <a href="#" className="link">{record.category}</a>
        </div>
      </div>
    </div>
  );
}

function RecordsSection() {
  return (
    <div className="records-section">
      <div className="section-header">
        <h2>Records</h2>
        <a href="#" className="see-more">See more records →</a>
      </div>
      <div className="records-grid">
        {recordsData.map((record) => (
          <RecordCard key={record.id} record={record} />
        ))}
      </div>
    </div>
  );
}

export default RecordsSection;

