import React from 'react';
import Header from './components/Header';
import InfoBanner from './components/InfoBanner';
import Sidebar from './components/Sidebar';
import TabsSection from './components/TabsSection';
import RecordsSection from './components/RecordsSection';
import MediaSection from './components/MediaSection';
import CollectionsSection from './components/CollectionsSection';
import TopPeopleSection from './components/TopPeopleSection';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <InfoBanner />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div className="results-count">1-10 of 203 matching results</div>
          <TabsSection />
          <RecordsSection />
          <MediaSection />
          <CollectionsSection />
          <TopPeopleSection />
        </div>
      </div>
    </div>
  );
}

export default App;

