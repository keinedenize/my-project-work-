import React from "react";
import "./Servicespage.css";
import serviceImage from "../assets/part-famous-abu-dhabi-sheikh-zayed-mosque.jpg"
import secondImage from "../assets/croissant-boiled-egg-orange-juice-yogurt-breakfast-tray-bed-hotel-room.jpg"
import thirdImage from "../assets/muslim-women-consulting-map-while-being-vacation.jpg"

function Servicespage() {
  return (
    <div className="servicespage">
      {/* Navbar */}
      <nav className="navbar">
        <img src="/logo.png" alt="AJJA-YAAD Logo" className="logo" />
        <ul className="nav-links">
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Services</li>
          <li>Booking</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <img src="/background.jpg" alt="Mosque" className="hero-bg" />
        <div className="hero-overlay">
          <h1 className="main-title">AJJA-YAAD</h1>
          <h2 className="sub-title">HIJJAA AND UMRAH SERVICES</h2>
        </div>
      </div>

      {/* Service Cards */}
      <div className="cards-container">
        <div className="service-card">
          <img src = {serviceImage} alt="Visa Support" />
        </div>
        <div className="service-card">
          <img src={secondImage} alt="Hotel Booking" />
        </div>
        <div className="service-card">
          <img src= {thirdImage} alt="Transport" />
        </div>
      </div>

      {/* Buttons */}
      <div className="cta-buttons">
        <button className="primary-btn">BOOK NOW</button>
        <button className="secondary-btn">UP TO 15% OFF</button>
      </div>

      {/* Arabic Text */}
      <div className="arabic-text">تَبَارَكَ اللَّهُ</div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-columns">
          <div>
            <h4>CONTACT US</h4>
            <p>+256 XXX XXX</p>
            <p>ajjayaad@gmail.com</p>
          </div>
          <div>
            <h4>LOCATION</h4>
            <p>Kampala, Level 5</p>
            <p>Makkah Towers</p>
            <p>Saudi Arabia</p>
          </div>
          <div>
            <h4>QUICK LINKS</h4>
            <p>Facebook</p>
            <p>WhatsApp</p>
          </div>
          <div>
            <h4>INFORMATION</h4>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 AJJA-YAAD Hijja and Umrah Services. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Servicespage;

