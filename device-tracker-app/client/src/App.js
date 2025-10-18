import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import HomePage from './components/HomePage';
import DeviceTracker from './components/DeviceTracker';
import DownloadPage from './components/DownloadPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <div className="main-content">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/tracker" element={<DeviceTracker />} />
                  <Route path="/download" element={<DownloadPage />} />
                </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
