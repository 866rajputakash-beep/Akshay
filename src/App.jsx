import React from 'react';
import './App.css';

function App() {
  return (
    <div className="landing-page">
      <div className="landing-content">

        <h1>Paradise Nursery</h1>

        <h2>Welcome to Paradise Nursery</h2>

        <p>
          Discover the beauty of nature with our collection
          of indoor plants, outdoor plants and succulents.
        </p>

        <button
          onClick={() => window.location.href = '/products'}
        >
          Get Started
        </button>

      </div>
    </div>
  );
}

export default App;
