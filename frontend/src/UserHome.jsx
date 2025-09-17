// src/UserHome.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./UserHome.css";

const UserHome = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="home-wrapper">
        {/* Hero Section */}
        <section className="hero-section">
          <h1 className="hero-title">Welcome to WipeOutHunger</h1>
          <p className="hero-subtitle">
            Bridge the gap between surplus and need. Donate food, save lives.
          </p>
          <button
            className="primary-btn"
            onClick={() => navigate("/donor-registration")}
          >
            Start Donating
          </button>
        </section>

        {/* Quick Actions */}
        <section className="home-cards">
          <div
            className="card"
            onClick={() => navigate("/donor-registration")}
          >
            <h3 className="card-title">Register a Donation</h3>
            <p>Enter donor and food details</p>
          </div>

        

<div className="card" onClick={() => navigate('/donor-status')}>        
      <h3 className="card-title">Reports</h3>
            <p>View donation reports</p>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="impact-section">
          <div className="impact-card">
            <div className="impact-icon bg-orange">🍱</div>
            <h4>10,000+ Meals</h4>
            <p>Distributed to Needy</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon bg-pink">👥</div>
            <h4>1500+ Donors</h4>
            <p>Contributed Food</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon bg-green">🏥</div>
            <h4>300+ NGOs</h4>
            <p>Helped via Platform</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default UserHome;
