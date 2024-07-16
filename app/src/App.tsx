import React from 'react';
import './App.css';
import PageRoutes from './PageRoutes';
import { BrowserRouter } from 'react-router-dom';
import Header from './Components/Header';
import SAPHeader from './Components/Header';
import DiagramPage from './Pages/Diagram/DiagramPage';

function App() {
  return (
    <div className='App'>
      <SAPHeader />
      <DiagramPage />
      <BrowserRouter>{PageRoutes()}</BrowserRouter>
    </div>
  );
}

export default App;
