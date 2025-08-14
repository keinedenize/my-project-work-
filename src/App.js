import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/Homepage';
import ServicesPage from './pages/ServicesPage';
import Aboutuspage from './pages/Aboutuspage';
import Contactuspage from './pages/Contactuspage';
import BookingsPage from './pages/Bookingspage';

function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<Aboutuspage />} />
        <Route path="/contact" element={<Contactuspage />} />
        <Route path="/bookings" element={<BookingsPage />} />
      </Routes>
      
      <Footer />
    </Router>
  );
}

export default App;
