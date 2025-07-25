import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import RegisterCustomer from './components/RegisterCustomer';
import LoginPage from './components/LoginPage'; // You’ll create this soon
import ServiceSelection from './components/ServiceSelection';
import DestinationSelection from './components/DestinationSelection';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterCustomer />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/services" element={<ServiceSelection />} />
        <Route path="/destinations" element={<DestinationSelection />} />
        {/* More routes coming soon */}
      </Routes>
    </Router>
  );
}

export default App;
