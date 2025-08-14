import React from 'react';
import { Link } from 'react-router-dom';
import './nav.css';
import logo from '../assets/logo.jpg';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="AJ-YAAD Logo" className="logo" />
        <h1>AJ-YAAD</h1>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/bookings">Bookings</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
