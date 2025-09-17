import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import UserHome from "./UserHome"; 
import AdminHome from "./AdminHome"; 
import Dashboard from "./Dashboard"; 
import DonorForm from "./components/DonorForm";

import DonorStatus from "./components/DonorStatus";
import DonorDetails from "./components/DonorDetails";
import Login from "./Login";
import Volunteers from "./components/Volunteers";
import AdminApproval from "./components/AdminApproval";
import AllDonations from "./components/AllDonations";
import AdminReports from "./components/AdminReports";
import AboutUs from "./components/AboutUs";

function App() {
  const role = localStorage.getItem("role");

  return (
    <Routes>
      {/* ✅ Default: always redirect to login when app starts */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />   
      <Route path="/volunteer-details" element={<Volunteers/>} />   

      {/* Common Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />   

      {/* User Routes */}
      <Route path="/user" element={<UserHome />} /> 

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminHome />} /> 

      {/* Forms */}
      <Route path="/donor-registration" element={<DonorForm />} />


      {/* Donor */}
      <Route path="/donor-status" element={<DonorStatus />} />
      <Route path="/donor-details" element={<DonorDetails />} />
      <Route path="/admin-approvals" element={<AdminApproval />} />
      <Route path="/all-donations" element={<AllDonations />} />
      <Route path="/admin-reports" element={<AdminReports />} />
      <Route path="/about-us" element={<AboutUs />} />

      {/* Role-based Home */}
      <Route 
        path="/home" 
        element={
          role === "admin" ? <Navigate to="/admin" /> : <Navigate to="/user" />
        } 
      />
    </Routes>
  );
}

export default App;
