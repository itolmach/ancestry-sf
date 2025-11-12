import React from 'react';
import './CollectionsSection.css';

const collectionsData = [
  {
    id: 1,
    name: 'Richard Smith Sr',
    parent: 'John A Helen G',
    residence: '1910 Boston Ward 19, Norfolk, WI',
    birthplace: 'Massachusetts',
  },
  {
    id: 2,
    name: 'Richard Smith Jr',
    parent: 'Jessica Smith',
    residence: '476 2nd St, San Francisco, CA',
    birthplace: 'New York',
  },
  {
    id: 3,
    name: 'Richard Smith III',
    parent: 'Alexandra Cortez',
    residence: '1910 Boston Ward 19, New York, NYC',
    birthplace: 'Massachusetts',
  },
];

const collectionsData2 = [
  {
    id: 1,
    collection: 'Richard Keith Smith',
    event: 'Helen G Smith',
    date: '1910 US Fed Cen, Norfolk, WI',
    location: 'New York',
  },
  {
    id: 2,
    collection: 'Richard Smith Jr',
    event: 'Jane Smith',
    date: '1910 New Fed Cen, San Francisco, CA',
    location: 'New York',
  },
  {
    id: 3,
    collection: 'Richard Smith III',
    event: 'Jane Smith',
    date: '1910 Boston Ward 19, New York, NYC',
    location: 'Massachusetts',
  },
];

function CollectionsSection() {
  return (
    <div className="collections-section">
      <div className="section-header">
        <h2>Collections</h2>
        <a href="#" className="see-more">See more collections →</a>
      </div>

      <div className="collection-table-wrapper">
        <div className="collection-header-row">
          <span className="tree-icon">🌳</span>
          <span className="collection-title">Found in Census</span>
          <button className="see-more-button">See more like this</button>
        </div>
        <table className="collection-table">
          <thead>
            <tr>
              <th>
                Name
                <span className="sort-icon">↕</span>
              </th>
              <th>
                Parent or spouse
                <span className="sort-icon">↕</span>
              </th>
              <th>
                Residence in 1930
                <span className="sort-icon">↕</span>
              </th>
              <th>
                Birthplace
                <span className="sort-icon">↕</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {collectionsData.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.name}</strong>
                </td>
                <td>{item.parent}</td>
                <td>{item.residence}</td>
                <td><strong>{item.birthplace}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="collection-table-wrapper">
        <div className="collection-header-row">
          <span className="tree-icon">🌳</span>
          <span className="collection-title">Found in Possible Relations & Enigration</span>
          <button className="see-more-button">See more like this</button>
        </div>
        <table className="collection-table">
          <thead>
            <tr>
              <th>
                Name
                <span className="sort-icon">↕</span>
              </th>
              <th>
                Parent or spouse
                <span className="sort-icon">↕</span>
              </th>
              <th>
                Residence in 1930
                <span className="sort-icon">↕</span>
              </th>
              <th>
                Birthplace
                <span className="sort-icon">↕</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {collectionsData2.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.collection}</strong>
                </td>
                <td>{item.event}</td>
                <td>{item.date}</td>
                <td><strong>{item.location}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CollectionsSection;

