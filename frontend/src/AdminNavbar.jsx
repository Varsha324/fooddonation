// src/components/AdminNavbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const navigate = useNavigate();

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.clear(); // remove role, token, etc.
    navigate("/login");   // redirect to login page
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-logo">Surplus Food Waste Management System-Admin</div>
      <ul className="admin-nav-links">
        <li><Link to="/admin">Home</Link></li>
        <li><Link to="/admin-reports">Reports</Link></li>
        <li><Link to="/admin-approvals">Approvals</Link></li>
        <li><Link to="/all-donations">Donations</Link></li>
        <li>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default AdminNavbar;
