import React from 'react';
import './App.css';
import PageRoutes from './PageRoutes';
import { BrowserRouter } from 'react-router-dom';
import Header from './Components/Header';
import SAPHeader from './Components/Header';

function App() {
  return (
    <div className='App'>
      <SAPHeader />
      <BrowserRouter>{PageRoutes()}</BrowserRouter>
    </div>
  );
}

export default App;
