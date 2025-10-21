import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BrowseRange from './components/BrowseRange';
import OurProducts from './components/OurProducts';
import RoomsInspiration from './components/RoomsInspiration';
import ShareSetup from './components/ShareSetup';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <BrowseRange />
      <OurProducts />
      <RoomsInspiration />
      <ShareSetup />
      <Footer />
    </div>
  );
}

export default App;
