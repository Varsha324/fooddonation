// src/components/DonorStatus.js
import React, { useEffect, useState } from "react";
import "../App.css";
import Navbar from "../Navbar";
import { getRegisterations } from "../Api";

const DonorStatus = () => {
  const [donors, setDonors] = useState([]);


  // Fetch all donors from backend
  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await getRegisterations();
        setDonors(response.data);
      } catch (error) {
        console.error("Error fetching donor data:", error);
      }
    };
    fetchDonors();
  }, []);



  return (
    <>
      <Navbar />
      <div className="status-page">
        <h2>Donor Status</h2>

        <div className="status-table-container">
          <table className="status-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact</th>
                <th>Email</th>
                <th>District</th>
                <th>Status</th>
                <th>Volunteer</th>
              </tr>
            </thead>
            <tbody>
              {donors.length > 0 ? (
                donors.map((donor) => (
                  <tr key={donor._id}>
                    <td>{donor.name}</td>
                    <td>{donor.contactNumber}</td>
                    <td>{donor.email}</td>
                    <td>{donor.district}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          donor.status?.toLowerCase() || "unknown"
                        }`}
                      >
                        {donor.status || "Unknown"}
                      </span>
                    </td>
                   <td>
                  {donor.volunteers && donor.volunteers.length > 0
                    ? donor.volunteers.join(", ")
                    : "Not Assigned"}
                </td>
                    
                   
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    style={{ textAlign: "center", padding: "15px" }}
                  >
                    No donor data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default DonorStatus;