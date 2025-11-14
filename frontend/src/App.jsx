import React from 'react';
import HomePage from './pages/HomePage';
import './App.css'; // Keep this if there are global styles not handled by Tailwind, otherwise remove.

function App() {
  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App
