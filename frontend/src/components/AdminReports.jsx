// src/AdminReports.jsx
import React, { useEffect, useState } from "react";
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import "./AdminReports.css";
import AdminNavbar from "../AdminNavbar";
// ✅ FIXED import
import { getRegisterations } from "../Api"; // ✅ Use API.js helper

export default function AdminReports() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch donations using API.js
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const { data } = await getRegisterations();
        setDonations(data);
      } catch (err) {
        console.error("Error fetching reports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  if (loading) return <p>Loading reports...</p>;

  // ✅ Summary counts
  const approved = donations.filter((d) => d.status === "Approved").length;
  const rejected = donations.filter((d) => d.status === "Rejected").length;
  const pending = donations.filter((d) => d.status === "Pending").length;
  const total = donations.length;

  // ✅ Pie data (status distribution)
  const pieData = [
    { name: "Approved", value: approved },
    { name: "Rejected", value: rejected },
    { name: "Pending", value: pending },
  ];

  const COLORS = ["#4CAF50", "#F44336", "#FFC107"];

  return (
    <>
      <AdminNavbar />
      <div className="reports-wrapper">
        <h1>Donation Reports</h1>

        {/* Summary Cards */}
        <div className="report-cards">
          <div className="report-card approved">
            <h2>{approved}</h2>
            <p>Approved Donations</p>
          </div>
          <div className="report-card rejected">
            <h2>{rejected}</h2>
            <p>Rejected Donations</p>
          </div>
          <div className="report-card pending">
            <h2>{pending}</h2>
            <p>Pending Donations</p>
          </div>
          <div className="report-card total">
            <h2>{total}</h2>
            <p>Total Donations</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-container">
          {/* Pie Chart - Status Distribution */}
          <div className="chart-box">
            <h3>Donation Status Distribution</h3>
            <ResponsiveContainer width={300} height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
