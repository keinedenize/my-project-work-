import React from 'react';
import './Contactuspage.css';
import contactImage from "../assets/happy-office-colleagues-chatting-smartphones.jpg"

const Contactuspage = () => {
  return (
    <div className="contactus-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#contact" className="active">Contact Us</a>
          <a href="#services">Services</a>
          <a href="#booking">Booking</a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="image-section">
          <img 
            src= {contactImage}
            alt="Contact" 
            className="contact-image"
          />
        </div>
        
        <div className="form-section">
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="firstName">FIRST NAME</label>
              <input type="text" id="firstName" name="firstName" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="lastName">LAST NAME</label>
              <input type="text" id="lastName" name="lastName" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">EMAIL ADDRESS</label>
              <input type="email" id="email" name="email" required />
            </div>
            
            <div className="form-buttons">
              <button type="submit" className="btn primary">SEND A MESSAGE</button>
              <button type="button" className="btn secondary">SHARE YOUR EXPERIENCE</button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-section">
          <h3>CONTACT US</h3>
          <p>+1 (555) 123-4567</p>
        </div>
        
        <div className="footer-section">
          <h3>LOCATION</h3>
          <p>123 Business Rd.<br />Suite 100<br />City, State 12345</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#booking">Booking</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Online-sites</h3>
          <div className="social-links">
            <a href="#facebook">FB</a>
            <a href="#twitter">TW</a>
            <a href="#instagram">IG</a>
            <a href="#linkedin">IN</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contactuspage;
