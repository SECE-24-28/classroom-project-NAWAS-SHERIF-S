import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminSignupFormComponent = () => {
  const [getAdmins, setGetAdmins] = useState([]);
  
  const onSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post(
        "http://localhost:21000/api/v1/Admin/adminSignup",
        {
          firstName: e.target.firstname.value,
          email: e.target.email.value,
          secondName: e.target.secondname.value,
          mobileNumber: e.target.mobile.value,
          password: e.target.password.value,
        }
      );
      
      console.log("✅ Admin Response:", response.data);
      if (response.data.success === true) {
        console.log("✅ Admin created successfully!");
        getAdminsFunction();
        e.target.reset();
      }
    } catch (e) {
      console.log("Error:", e.message);
    }
  };

  const getAdminsFunction = async () => {
    try {
      const response = await axios.get(
        "http://localhost:21000/api/v1/Admin/getAdmins"
      );
      setGetAdmins(response.data.data);
    } catch (e) {
      console.log("Error fetching admins:", e);
    }
  };

  useEffect(() => {
    getAdminsFunction();
  }, []);

  return (
    <div>
      <h2>Admin Signup Form</h2>
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" required />
        <label htmlFor="firstname">First name</label>
        <input type="text" id="firstname" required />
        <label htmlFor="secondname">Second name</label>
        <input type="text" id="secondname" />
        <label htmlFor="mobile">Mobile number</label>
        <input type="tel" id="mobile" />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" required />
        <button type="submit">Create Admin</button>
      </form>

      <hr />
      <h3>All Admins ({getAdmins.length}):</h3>
      {getAdmins.map(admin => (
        <div key={admin._id} style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
          <p><strong>Name:</strong> {admin.firstName} {admin.secondName}</p>
          <p><strong>Email:</strong> {admin.email}</p>
          <p><strong>Mobile:</strong> {admin.mobileNumber}</p>
          <p><strong>ID:</strong> {admin._id}</p>
        </div>
      ))}
    </div>
  );
};

export default AdminSignupFormComponent;