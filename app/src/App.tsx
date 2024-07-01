import React from 'react';
import './App.css';
import PageRoutes from './PageRoutes';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        {PageRoutes()}
      </BrowserRouter>
    </div>
  );
}

export default App;
