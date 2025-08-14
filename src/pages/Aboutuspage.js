import React from "react";
import "./Aboutuspage.css"; 
import secondImage from "../assets/Masjid-Nabawi-Madinah.jpg";
import thirdImage from "../assets/musa.jpg";

function Aboutuspage() {
  return (
    <div className="about-page">
      <h1>About AJJAD-YAAD</h1>

      <p className="about-description">
        AJJAD-YAAD is committed to providing exceptional Hijja and Umrah services that
        are spiritually enriching, well-coordinated, and affordable. We focus on making
        your journey to the holy lands memorable and seamless.
      </p>

      <div className="about-images">
        <img
          src={secondImage}
          alt="Masjid-Nabawi-Madinah"
          className="about-image"
        />
        <img
          src={thirdImage}
          alt="Pilgrimage-Moment"
          className="about-image"
        />
      </div>
    </div>
  );
}

export default Aboutuspage;
