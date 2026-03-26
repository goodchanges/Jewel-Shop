// src/App.js
import React from 'react';
import GoldJewelry from './GoldJewelry';
import DiamondJewelry from './DiamondJewelry';
import './App.css'; // Optional: for styling

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: 'center' }}>Jewel Shop Billing App</h1>
      <div className="billing-container">
        <GoldJewelry />
        <DiamondJewelry />
      </div>
    </div>
  );
}

export default App;