import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// ✅ Automatically attach token if present
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`; // ✅ added backticks
  }
  return req;
});

/* ============================
   AUTH ROUTES
============================ */
export const loginUser = (data) => API.post("/api/users/login", data);
export const signUpUser = (data) => API.post("/api/users/signup", data);
export const getCurrentUser = () => API.get("/api/users/current");

/* ============================
   DONATIONS / REGISTERATIONS
============================ */

export const getRegisterations = () => API.get("/api/donations");

// 👉 Donations for logged-in user
export const getRegisteration = (userId) =>
  API.get(`/api/donations/user/${userId}`); // ✅ added backticks

// 👉 Single donation by id (for “View”)
export const getDonationById = (donationId) =>
  API.get(`/api/donations/${donationId}`); // ✅ changed param to donationId & backticks

export const createRegisteration = (formData) =>
  API.post("/api/donations", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateRegisteration = (donationId, formData) =>
  API.put(`/api/donations/${donationId}`, formData, { // ✅ changed param to donationId & backticks
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteRegisteration = (donationId) =>
  API.delete(`/api/donations/${donationId}`); // ✅ changed param to donationId & backticks

/* ============================
   UPLOADS / ML CLASSIFICATION
============================ */
export const uploadImage = (formData) =>
  API.post("/api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getUploads = () => API.get("/api/upload");

export default API;