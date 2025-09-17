// src/AllDonationsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import "./AllDonations.css";
import AdminNavbar from "../AdminNavbar";
import { getRegisterations } from "../Api"; // Your API function

export default function AllDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [perPage] = useState(5);

  // Fetch donations
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const data = await getRegisterations();
        setDonations(data.data || data); // handle API response format
      } catch (err) {
        setError(err.message || "Failed to fetch donations");
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  // Filtering
  const filtered = useMemo(() => {
    return donations.filter((d) => {
      const q = query.trim().toLowerCase();
      if (
        q &&
        !(
          (d.name && d.name.toLowerCase().includes(q)) ||
          (d.foodType && d.foodType.toLowerCase().includes(q)) ||
          (d.district && d.district.toLowerCase().includes(q)) ||
          (d._id && d._id.toString().toLowerCase().includes(q))
        )
      ) return false;

      if (statusFilter !== "All" && d.status !== statusFilter) return false;

      return true;
    });
  }, [donations, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const pageData = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page, perPage]);

  return (
    <>
      <AdminNavbar />
      <div className="all-donations-wrapper">
        <h1>All Donations</h1>

        {loading && <p>Loading donations...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}

        {!loading && !error && (
          <>
            {/* Filters */}
            <div className="filters">
              <input
                type="text"
                placeholder="Search by name, food type, district or ID..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">All</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Table */}
            <table className="donations-table">
              <thead>
                <tr>
                
                  <th>Name</th>
                  <th>Food Type</th>
                  <th>District</th>
                  <th>Quantity (Kg)</th>
                  <th>Volunteers</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {pageData.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "20px", color: "#777" }}>
                      No donations found.
                    </td>
                  </tr>
                ) : (
                  pageData.map((d) => (
                    <tr key={d._id}>
                     
                      <td>{d.name || "-"}</td>
                      <td>{d.foodType || "-"}</td>
                      <td>{d.district || "-"}</td>
                      <td>{d.quantityKg || 0}</td>
                      <td>{(d.volunteers && d.volunteers.join(", ")) || "-"}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            d.status === "Approved"
                              ? "status-approved"
                              : d.status === "Rejected"
                              ? "status-rejected"
                              : "status-pending"
                          }`}
                        >
                          {d.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="pagination">
              <p>
                Page {page} of {totalPages}
              </p>
              <div className="controls">
                <button className="btn-nav" onClick={() => setPage((p) => Math.max(1, p - 1))}>
                  Prev
                </button>
                <button className="btn-nav" onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
