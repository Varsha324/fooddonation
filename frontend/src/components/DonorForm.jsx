import React, { useState } from 'react';
import Navbar from '../Navbar';
import { useNavigate } from 'react-router-dom';
import './Form.css';
import { createRegisteration } from '../Api'; // 👈 use API helper

const districts = ['Dindigul', 'Chennai', 'Madurai', 'Coimbatore', 'Erode', 'Kanyakumari'];

const DonorForm = () => {
  const [form, setForm] = useState({
    name: '',
    contactNumber: '',
    email: '',
    foodType: '',
    pincode: '',
    district: '',
    foodCategory: '',
    consistency: '',
    quantityKg: '',
    expiryDate: ''
  });

  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append("image", image);

      await createRegisteration(formData);

      alert("Donation submitted successfully!");
      navigate('/'); // 👈 redirect after submit
    } catch (error) {
      console.error(error);
      alert("Failed to submit donation. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <form className="container-reg" onSubmit={handleSubmit}>
        <h2>Donor Registration</h2>

        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="contactNumber" placeholder="Contact Number" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="foodType" placeholder="Food Type" onChange={handleChange} required />
        <input name="pincode" placeholder="Pincode" onChange={handleChange} required />

        <select name="district" onChange={handleChange} required>
          <option value="">Select District</option>
          {districts.map(d => <option key={d} value={d}>{d}</option>)}
        </select>

        <input name="foodCategory" placeholder="Food Category" onChange={handleChange} required />
        <input name="consistency" placeholder="Consistency" onChange={handleChange} required />
        <input name="quantityKg" type="number" placeholder="Quantity (Kg)" onChange={handleChange} required />
        <input name="expiryDate" type="date" onChange={handleChange} required />

        <input type="file" name="image" accept="image/*" onChange={handleImageChange} required />

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default DonorForm;
