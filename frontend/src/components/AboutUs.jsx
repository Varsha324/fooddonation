import React from "react";
import "./AboutUs.css"; 
import Navbar from "../Navbar"; 

const AboutUs = () => {
  return (
    <>
      <Navbar />
      <div className="about-container">
        <div className="about-box">
          <h1 className="about-title">About Us</h1>

          <p className="about-intro">
            At <span className="highlight">Surplus Food Waste Management</span>, 
            we believe that <em>no plate should go empty while food goes to waste</em>. 
            Our mission is to bridge the gap between surplus food and hunger by 
            connecting donors, volunteers, and communities in need through a 
            smart and efficient platform.
          </p>

          {/* Vision & Mission Section */}
          <div className="about-grid">
            <div className="about-card">
              <h2 className="section-title">Our Vision</h2>
              <p>
                To create a <span className="highlight">hunger-free society</span> 
                where surplus food is utilized responsibly, ensuring 
                <span className="highlight"> zero food wastage</span> and 
                <span className="highlight"> maximum social impact</span>.
              </p>
            </div>

            <div className="about-card">
              <h2 className="section-title">Our Mission</h2>
              <ul>
                <li>Collect safe and surplus food from donors.</li>
                <li>Verify donations using smart AI technology.</li>
                <li>Assign volunteers for timely collection & delivery.</li>
                <li>Ensure food reaches the right hands at the right time.</li>
              </ul>
            </div>
          </div>

          {/* How We Work */}
          <div className="about-section">
            <h2 className="section-title">How We Work</h2>
            <ol>
              <li>Donors register and submit food details with images.</li>
              <li>Our system analyzes the food using AI checks.</li>
              <li>Admins approve donations and assign volunteers.</li>
              <li>Volunteers collect and distribute food to NGOs & shelters.</li>
            </ol>
          </div>

          {/* Why Choose Us */}
          <div className="about-section">
            <h2 className="section-title">Why Choose Us?</h2>
            <ul>
              <li><strong>Tech-driven approach:</strong> Ensures food quality & safety.</li>
              <li><strong>Transparent process:</strong> Every donation is tracked.</li>
              <li><strong>Community impact:</strong> Reducing hunger while saving the environment.</li>
              <li><strong>Sustainable future:</strong> Contributing to Zero Hunger & Zero Waste goals.</li>
            </ul>
          </div>

          {/* Closing Statement */}
          <div className="about-closing">
            <p>
              ✨ Together, let’s make food go to the <em>needy, not the bin</em>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
