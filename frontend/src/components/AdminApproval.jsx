import React, { useEffect, useState } from "react";
import AdminNavbar from "../AdminNavbar";
import { getRegisterations, getDonationById, updateRegisteration } from "../Api"; // ✅ use API helpers
import "./AdminApproval.css";

const AdminApprovals = () => {
  const [donations, setDonations] = useState([]);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [selectedVolunteer, setSelectedVolunteer] = useState("");
  const [loadingDetail, setLoadingDetail] = useState(false);

  // 🔹 Fetch all donations when page loads
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const res = await getRegisterations();
        setDonations(res.data);
      } catch (err) {
        console.error("Error fetching donations:", err);
      }
    };
    fetchDonations();
  }, []);

  // 🔹 Fetch single donation by donationId
  const handleView = async (donationId) => { // ✅ changed param to donationId
    try {
      setLoadingDetail(true);
      const res = await getDonationById(donationId); // ✅ use API helper
      setSelectedDonation(res.data);
      setSelectedVolunteer(res.data.assignedVolunteer || ""); // ✅ updated field name
    } catch (err) {
      console.error("Error loading details:", err);
      alert("Could not load donation details.");
    } finally {
      setLoadingDetail(false);
    }
  };

  // 🔹 Approve + assign volunteer
  const handleApprove = async () => {
    if (!selectedVolunteer) {
      alert("Please select a volunteer first.");
      return;
    }
    await updateStatus(selectedDonation._id, "Approved", selectedVolunteer); // ✅ _id remains for DB update
  };

  // 🔹 Reject donation
  const handleCloseAndReject = async () => {
    if (!window.confirm("Close and mark donation as Rejected?")) return;
    await updateStatus(selectedDonation._id, "Rejected");
  };

  // 🔹 Update donation status / volunteer
  const updateStatus = async (donationId, status, volunteer) => { // ✅ changed param to donationId
    try {
      const res = await updateRegisteration(donationId, {
        status,
        ...(volunteer ? { assignedVolunteer: volunteer } : {}),
      });
      setDonations((prev) =>
        prev.map((d) => (d._id === donationId ? res.data : d))
      );
      setSelectedDonation(null);
      setSelectedVolunteer("");
    } catch (err) {
      console.error("Error updating donation:", err);
      alert("Failed to update donation.");
    }
  };

  return (
    <>
      <AdminNavbar />
      <div className="admin-container">
        <h1>Donations</h1>

        <table className="donation-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Donor Name</th>
              <th>District</th>
              <th>Quantity</th>
              <th>Date</th>
              <th>Status</th>
              <th>Volunteer</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation, idx) => (
              <tr key={donation._id}>
                <td>{idx + 1}</td>
                <td>{donation.name}</td>
                <td>{donation.district}</td>
                <td>{donation.quantityKg} kg</td>
                <td>
                  {donation.expiryDate
                    ? new Date(donation.expiryDate).toLocaleDateString()
                    : ""}
                </td>
                <td>{donation.status}</td>
                <td>{donation.assignedVolunteer || "Not Assigned"}</td>
                <td>
                  <button onClick={() => handleView(donation._id)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Detail card */}
        {loadingDetail && <p>Loading details…</p>}

        {selectedDonation && !loadingDetail && (
          <div className="donation-detail-card">
            <h2>Donation Details</h2>

            <p><strong>Name:</strong> {selectedDonation.name}</p>
            <p><strong>Email:</strong> {selectedDonation.email}</p>
            <p><strong>Contact:</strong> {selectedDonation.contactNumber}</p>
            <p><strong>District:</strong> {selectedDonation.district}</p>
            <p><strong>Pincode:</strong> {selectedDonation.pincode}</p>
            <p><strong>Food Type:</strong> {selectedDonation.foodType}</p>
            <p><strong>Category:</strong> {selectedDonation.foodCategory}</p>
            <p><strong>Consistency:</strong> {selectedDonation.consistency}</p>
            <p><strong>Quantity:</strong> {selectedDonation.quantityKg} kg</p>
            <p>
              <strong>Expiry:</strong>{" "}
              {selectedDonation.expiryDate
                ? new Date(selectedDonation.expiryDate).toLocaleDateString()
                : ""}
            </p>
           
            <p>
              <strong>AI Prediction:</strong> {selectedDonation.prediction || "N/A"}{" "}
              {selectedDonation.confidence
                ? `(${selectedDonation.confidence.toFixed(2)}%)`
                : ""}
            </p>

            <p><strong>Status:</strong> {selectedDonation.status}</p>

            {selectedDonation.imageUrl && (
              <div style={{ margin: "8px 0" }}>
                <img
                  src={selectedDonation.imageUrl}
                  alt="donation"
                  style={{ maxWidth: "320px" }}
                />
              </div>
            )}

            {/* Volunteer dropdown */}
            <label><strong>Assign Volunteer:</strong></label>
            <select
              value={selectedVolunteer}
              onChange={(e) => setSelectedVolunteer(e.target.value)}
            >
              <option value="">-- Select Volunteer --</option>
              {["Arun", "Priya", "Kavin", "Sita"].map((vol, i) => (
                <option key={i} value={vol}>
                  {vol}
                </option>
              ))}
            </select>

            <div className="actions" style={{ marginTop: 12 }}>
              <button onClick={handleApprove}>✅ Assign & Approve</button>
              <button
                onClick={handleCloseAndReject}
                style={{ marginLeft: 8 }}
              >
                ❌ Close (Reject)
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminApprovals;