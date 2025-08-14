import React from "react";
import "./Homepage.css";
import backgroundImage from "../assets/beautiful-shot-sheikh-zayed-grand-mosque-abu-dhabi-daytime.jpg"
import passportImage from "../assets/medium-shot-female-flight-attendant-studio.jpg"
import accomodationandbreakfastImage from "../assets/croissant-boiled-egg-orange-juice-yogurt-breakfast-tray-bed-hotel-room.jpg"
import transportImage from "../assets/muslim-women-with-hijabs-taking-their-luggage-out-car-s-trunk-while-being-vacation.jpg"
import spiritualguidanceImage from "../assets/two-international-business-women-sitting-conference-room.jpg"
import tourguideImage from "../assets/friends-consulting-map-together.jpg"
import toursitesImage from "../assets/archs-shekh-zayed-grand-mosque-reflect-water-before-it.jpg"


function Homepage() {
  return (
    <div className="homepage">
      <nav className="navbar">
        <div className="logo">AJJAD-YAAD</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Services</li>
          <li>Booking</li>
        </ul>
      </nav>

      <header className="header-section">
        <img src = {backgroundImage} alt = "beautiful-shot-sheikh-zayed-grand-mosque-abu-dhabi-daytime"
          className="header-image"
        />
        <div className="header-text">
          <h1>AJJAD-YAAD</h1>
          <h2>HIJJA AND UMRAH SERVICES</h2>
        </div>
      </header>

      <section className="intro">
        <p>
          AJJAD Hajja and Umrah services is a trusted provider of high-quality pilgrimage
          experiences dedicated to ensuring a spiritually fulfilling and comfortable journey.
        </p>
      </section>

      <section className="packages">
        <h3>Package includes</h3>
        <div className="package-grid">
          <div className="package-card">
            <img src = {passportImage} alt="Passport" />
            <p>Passport and Visa services <br /> <span>Learn More</span></p>
          </div>
          <div className="package-card">
            <img src = {accomodationandbreakfastImage} alt="Accommodation" />
            <p>Accommodation and breakfast in Makkah & Madina <br /> <span>Learn More</span></p>
          </div>
          <div className="package-card">
            <img src={transportImage} alt="Transport" />
            <p>Transport facilities <br /> <span>Learn More</span></p>
          </div>
          <div className="package-card">
            <img src = {tourguideImage} alt="Tour Guide" />
            <p>Tour guide services <br /> <span>Learn More</span></p>
          </div>
          <div className="package-card">
            <img src={spiritualguidanceImage} alt="Spiritual Guidance" />
            <p>Spiritual Guidance <br /> <span>Learn More</span></p>
          </div>
          <div className="package-card">
            <img src = {toursitesImage} alt="Tour Sites" />
            <p>Group tours to historical sites <br /> <span>Learn More</span></p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-columns">
          <div>
            <h4>CONTACT US</h4>
            <p>Phone: +256 XXX XXX</p>
            <p>Email: info@ajjadyyaad.com</p>
          </div>
          <div>
            <h4>LOCATION</h4>
            <p>Plot 123, Kampala Road</p>
            <p>Uganda</p>
          </div>
          <div>
            <h4>FOLLOW US</h4>
            <p>Facebook | Instagram</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Ajjad-Yaad Hajj and Umrah services. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;
