import React from 'react';
import { useNavigate } from 'react-router-dom';

import AdminNavbar from './AdminNavbar';
import './App.css';


const AdminHome = () => {
  const navigate = useNavigate();

  return (
    <>
      <AdminNavbar />
      <div className="dashboard-wrapper">
        <section className="hero-section">
          <h1>Welcome to WipeOutHunger</h1>
          <p>Manage food donations and keep hunger at bay through timely approvals.</p>
          <button onClick={() => navigate('/admin-approvals')}>View Pending Donations</button>
        </section>

        <section className="dashboard-cards">
          <div className="card" onClick={() => navigate('/admin-approvals')}>
            <h3>Pending Approvals</h3>
            <p>Approve or reject food donations</p>
          </div>

          <div className="card" onClick={() => navigate('/all-donations')}>
            <h3>All Donations</h3>
            <p>View history of approved/rejected donations</p>
          </div>

          <div className="card" onClick={() => navigate('/admin-reports')}>
            <h3>Reports</h3>
            <p>Generate and analyze donation trends</p>
          </div>
        </section>

        <section className="impact-section">
          <div className="impact-card">
            <div className="impact-icon bg-blue">
              <span role="img" aria-label="pending">⏳</span>
            </div>
            <h4>75+ Pending</h4>
            <p>Donations awaiting approval</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon bg-green">
              <span role="img" aria-label="approved">✅</span>
            </div>
            <h4>980+ Approved</h4>
            <p>Successfully approved donations</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon bg-red">
              <span role="img" aria-label="rejected">❌</span>
            </div>
            <h4>20 Rejected</h4>
            <p>Rejected due to safety/quality issues</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminHome;
