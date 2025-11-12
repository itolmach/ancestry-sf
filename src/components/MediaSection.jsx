import React from 'react';
import './MediaSection.css';

const mediaItems = [
  { id: 1, alt: 'Historical photo 1' },
  { id: 2, alt: 'Historical photo 2' },
  { id: 3, alt: 'Historical photo 3' },
  { id: 4, alt: 'Historical photo 4' },
  { id: 5, alt: 'Historical photo 5' },
];

function MediaSection() {
  return (
    <div className="media-section">
      <div className="section-header">
        <h2>Media</h2>
        <a href="#" className="see-more">See more media →</a>
      </div>
      <div className="media-grid">
        {mediaItems.map((item) => (
          <div key={item.id} className="media-item">
            <div className="media-placeholder">
              <span className="photo-icon">📷</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MediaSection;

