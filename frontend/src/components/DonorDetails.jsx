// src/components/DonorDetails.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../App.css";
import Navbar from "../Navbar";

const DonorDetails = () => {
  const { id } = useParams(); // get donorId from URL
  const navigate = useNavigate();
  const [donor, setDonor] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch donor details from DB
  useEffect(() => {
    const fetchDonorDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/donors/${id}`);
        const data = await response.json();
        setDonor(data);
      } catch (error) {
        console.error("Error fetching donor details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDonorDetails();
  }, [id]);

  if (loading) return <p>Loading donor details...</p>;
  if (!donor) return <p>No donor details found.</p>;

  return (
    <>
      <Navbar />
      <div className="status-page">
        <h2>Donor Full Details</h2>
        <div className="status-box">
          <h3>Donor Information</h3>
          <p><strong>Name:</strong> {donor.name}</p>
          <p><strong>Contact:</strong> {donor.contact}</p>
          <p><strong>Email:</strong> {donor.email}</p>
          <p><strong>District:</strong> {donor.district}</p>

          <h3>Status</h3>
          <p>
            {donor.status}{" "}
            <span className={`status-tag ${donor.status.toLowerCase()}`}>
              {donor.status}
            </span>
          </p>

          {donor.volunteer ? (
            <>
              <h3>Volunteer Assigned</h3>
              <p><strong>Name:</strong> {donor.volunteer.name}</p>
              <p><strong>Contact:</strong> {donor.volunteer.contact}</p>
            </>
          ) : (
            <p><strong>Volunteer:</strong> Not Assigned</p>
          )}

          <button onClick={() => navigate(-1)} style={{ marginTop: "20px" }}>
            ← Go Back
          </button>
        </div>
      </div>
    </>
  );
};

export default DonorDetails;
