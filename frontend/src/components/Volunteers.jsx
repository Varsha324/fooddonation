import React, { useState } from "react";
import "./Volunteers.css";

const Volunteers = () => {
  const [selectedDistrict, setSelectedDistrict] = useState("");

  // Dummy data
  const volunteersData = {
    "Chennai": [
      { name: "Ravi Kumar", email: "ravi@example.com", contact: "9876543210" },
      { name: "Priya Sharma", email: "priya@example.com", contact: "9876543211" },
      { name: "Karthik R", email: "karthik@example.com", contact: "9876543212" },
      { name: "Meena L", email: "meena@example.com", contact: "9876543213" },
      { name: "Arjun S", email: "arjun@example.com", contact: "9876543214" },
    ],
    "Coimbatore": [
      { name: "Suresh P", email: "suresh@example.com", contact: "9876543220" },
      { name: "Lakshmi V", email: "lakshmi@example.com", contact: "9876543221" },
      { name: "Naveen A", email: "naveen@example.com", contact: "9876543222" },
      { name: "Deepa R", email: "deepa@example.com", contact: "9876543223" },
      { name: "Manoj K", email: "manoj@example.com", contact: "9876543224" },
      { name: "Sandhya S", email: "sandhya@example.com", contact: "9876543225" },
    ],
    "Madurai": [
      { name: "Rajesh K", email: "rajesh@example.com", contact: "9876543230" },
      { name: "Anitha M", email: "anitha@example.com", contact: "9876543231" },
      { name: "Mohan R", email: "mohan@example.com", contact: "9876543232" },
      { name: "Geetha S", email: "geetha@example.com", contact: "9876543233" },
      { name: "Dinesh T", email: "dinesh@example.com", contact: "9876543234" },
    ],
    "Trichy": [
      { name: "Vinoth K", email: "vinoth@example.com", contact: "9876543240" },
      { name: "Divya L", email: "divya@example.com", contact: "9876543241" },
      { name: "Kiran P", email: "kiran@example.com", contact: "9876543242" },
      { name: "Shalini R", email: "shalini@example.com", contact: "9876543243" },
      { name: "Balaji V", email: "balaji@example.com", contact: "9876543244" },
    ],
    "Salem": [
      { name: "Sathish K", email: "sathish@example.com", contact: "9876543250" },
      { name: "Harini S", email: "harini@example.com", contact: "9876543251" },
      { name: "Prakash M", email: "prakash@example.com", contact: "9876543252" },
      { name: "Kavya P", email: "kavya@example.com", contact: "9876543253" },
      { name: "Vignesh R", email: "vignesh@example.com", contact: "9876543254" },
      { name: "Revathi L", email: "revathi@example.com", contact: "9876543255" },
    ],
  };

  return (
    <div className="volunteers-page">
      <h2>Volunteer Directory</h2>

      <select
        className="district-select"
        value={selectedDistrict}
        onChange={(e) => setSelectedDistrict(e.target.value)}
      >
        <option value="">-- Select District --</option>
        {Object.keys(volunteersData).map((district) => (
          <option key={district} value={district}>
            {district}
          </option>
        ))}
      </select>

      <div className="volunteers-list">
        {selectedDistrict ? (
          volunteersData[selectedDistrict].map((volunteer, index) => (
            <div className="volunteer-card" key={index}>
              <h3>{volunteer.name}</h3>
              <p><strong>Email:</strong> {volunteer.email}</p>
              <p><strong>Contact:</strong> {volunteer.contact}</p>
            </div>
          ))
        ) : (
          <p className="placeholder">Please select a district to view volunteers.</p>
        )}
      </div>
    </div>
  );
};

export default Volunteers;
