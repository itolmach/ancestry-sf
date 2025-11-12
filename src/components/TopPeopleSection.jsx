import React from 'react';
import './TopPeopleSection.css';

const peopleData = [
  {
    id: 1,
    name: 'Richard Murray Smith',
    description: '"Dr Aaron William Peter Fredrick Von Donley", born 14 Feb 1888, Hollywood, Washington, Pennsylvania died...',
    parents: [
      { name: 'Peter Johnson', lifespan: '1850 - 1920' },
      { name: 'Mary Williams', lifespan: '1855 - 1925' },
    ],
    lifestory: {
      born: { date: '1919 Mar 13', place: 'Born: Maitland, New York' },
      died: { date: '1978 Mar 21', place: 'Died: Maitland, New York' },
    },
  },
  {
    id: 2,
    name: 'Richard Allen',
    description: '"Dr Aaron William Peter Fredrick Von Donley", born 14 Feb 1888, Hollywood, Washington, Pennsylvania died...',
    parents: [
      { name: 'Thomas Allen', lifespan: '1840 - 1910' },
      { name: 'Sarah Brown', lifespan: '1845 - 1915' },
    ],
    lifestory: {
      born: { date: '1919 Mar 13', place: 'Born: Maitland, New York' },
      died: { date: '1978 Mar 21', place: 'Died: Maitland, New York' },
    },
  },
  {
    id: 3,
    name: 'Richard Jones',
    description: '"Dr Aaron William Peter Fredrick Von Donley", born 14 Feb 1888, Hollywood, Washington, Pennsylvania died...',
    parents: [
      { name: 'David Jones', lifespan: '1860 - 1930' },
      { name: 'Elizabeth Wilson', lifespan: '1865 - 1935' },
    ],
    lifestory: {
      born: { date: '1919 Mar 13', place: 'Born: Maitland, New York' },
      died: { date: '1978 Mar 21', place: 'Died: Maitland, New York' },
    },
  },
];

function PersonCard({ person }) {
  return (
    <div className="person-card">
      <div className="person-avatar">👤</div>
      <h3 className="person-name">{person.name}</h3>
      <button className="save-to-tree-button">Save to tree</button>
      <p className="person-description">{person.description}</p>

      <div className="person-section">
        <h4 className="section-label">PARENTS</h4>
        {person.parents.map((parent, index) => (
          <div key={index} className="parent-row">
            <div className="parent-avatar">👤</div>
            <div className="parent-info">
              <div className="parent-name">{parent.name}</div>
              <div className="parent-lifespan">{parent.lifespan}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="person-section">
        <h4 className="section-label">LIFESTORY</h4>
        <div className="lifestory-timeline">
          <div className="timeline-event">
            <div className="event-date">{person.lifestory.born.date}</div>
            <div className="event-dot"></div>
            <div className="event-description">{person.lifestory.born.place}</div>
          </div>
          <div className="timeline-line"></div>
          <div className="timeline-event">
            <div className="event-date">{person.lifestory.died.date}</div>
            <div className="event-dot"></div>
            <div className="event-description">{person.lifestory.died.place}</div>
          </div>
        </div>
      </div>

      <div className="person-footer">
        <div className="footer-info">
          <span className="tree-icon">🌳</span>
          <span>Found in Smith Family Tree</span>
        </div>
        <div className="footer-info">
          <span className="photo-icon">🏷️</span>
          <span>2 hints</span>
        </div>
      </div>
    </div>
  );
}

function TopPeopleSection() {
  return (
    <div className="top-people-section">
      <div className="section-header">
        <h2>Top people</h2>
        <a href="#" className="see-more">See more people list →</a>
      </div>
      <div className="people-grid">
        {peopleData.map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    </div>
  );
}

export default TopPeopleSection;

