import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");   // ✅ remove login info
    navigate('/login');                // ✅ redirect to login page
  };

  return (
    <>
      <header className="navbar-header">
        <div className="navbar-title-single">Surplus Food Waste Management System</div>
        <button className="menu-toggle-right" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </header>

      <nav className={`full-sidebar right ${isOpen ? 'open' : ''}`}>
        <ul>
          <li><Link to="/user" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/donor-registration" onClick={() => setIsOpen(false)}>Donor Registration</Link></li>
          <li><Link to="/donor-status" onClick={() => setIsOpen(false)}>Donor Status</Link></li>
          <li><Link to="/about-us" onClick={() => setIsOpen(false)}>About Us</Link></li>
          <li>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
