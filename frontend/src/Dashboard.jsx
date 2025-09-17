import React, { useEffect, useState } from "react";
import './Dashboard.css';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, Legend, ResponsiveContainer
} from "recharts";
import { Bell, User } from "lucide-react";
import Navbar from "./Navbar";

function Dashboard() {
  const [stats, setStats] = useState({
    totalDonations: 0,
    foodDistributed: 0,
    activeVolunteers: 0,
    ngosAssociated: 0,
    donorStatus: []
  });

  // Assume userId is stored after login
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://localhost:5000/api/dashboard/${userId}`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error("Error fetching dashboard data:", err));
  }, [userId]);

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        {/* Topbar */}
        <div className="dashboard-topbar">
          <h1>Dashboard</h1>
          <div className="topbar-right">
            <Bell className="icon" />
            <div className="admin-info">
              <User className="icon" />
              <span>User</span>
            </div>
          </div>
        </div>

        {/* Stat Widgets */}
        <div className="stat-grid">
          <div className="stat-card"><p>Total Donations</p><h2>{stats.totalDonations}</h2></div>
          <div className="stat-card"><p>Food Distributed</p><h2>{stats.foodDistributed}</h2></div>
          <div className="stat-card"><p>Active Volunteers</p><h2>{stats.activeVolunteers}</h2></div>
          <div className="stat-card"><p>NGOs Associated</p><h2>{stats.ngosAssociated}</h2></div>
        </div>

        {/* Charts (dummy data for now) */}
        <div className="chart-grid">
          <div className="chart-card">
            <h3>Donation Trends</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={[
                { month: "Jan", donations: 120 },
                { month: "Feb", donations: 200 },
                { month: "Mar", donations: 320 },
                { month: "Apr", donations: 280 },
                { month: "May", donations: 450 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="donations" stroke=" #820a7aff" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>Volunteer Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={[
                { district: "District A", volunteers: 70 },
                { district: "District B", volunteers: 68 },
                { district: "District C", volunteers: 90 },
                { district: "District D", volunteers: 72 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="district" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="volunteers" fill=" #a5049bff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donor Status Table */}
        <div className="table-card">
          <h3>Recent Donor Status</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Donor Name</th>
                <th>Food Donated</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.donorStatus.length > 0 ? (
                stats.donorStatus.map((donor) => (
                  <tr key={donor.id}>
                    <td>{donor.id}</td>
                    <td>{donor.name}</td>
                    <td>{donor.food}</td>
                    <td className={`status ${donor.status.toLowerCase()}`}>
                      {donor.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">Loading...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
