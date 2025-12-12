import React, { useState } from "react";
import axios from "axios";
const SignupFormComponent = () => {
  const [users, setUsers] = useState([]);
  const getUsers = async () => {
    try {
      const response = await axios.get("http://localhost:21000/api/v1/User/getUsers");
      console.log('✅ Users fetched:', response.data.data);
      setUsers(response.data.data);
    } catch (error) {
      console.log('❌ Error fetching users:', error);
    }
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    
    const firstName = e.target.firstname.value;
    const email = e.target.email.value;
    
    console.log("Submitting:", { firstName, email });
    
    try {
      const response = await axios.post(
        "http://localhost:21000/api/v1/User/userSignup",
        {
          firstName: firstName,
          email: email,
        }
      );
      
      console.log("✅ Success:", response.data);
      alert("User created successfully!");
      
      // Clear form
      e.target.reset();
      
    } catch (error) {
      console.log("❌ Error:", error.response?.data || error.message);
      alert("Error creating user: " + (error.response?.data?.message || error.message));
    }
  };
  return (
    <div>
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
        <input type="text" id="email" />
        <label htmlFor="firstname">First name</label>
        <input type="text" id="firstname" />
        <button type="submit">Submit</button>
      </form>
      
      <hr />
      <button onClick={getUsers}>Get All Users</button>
      
      <div>
        <h3>Users ({users.length}):</h3>
        {users.map(user => (
          <div key={user._id} style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
            <p><strong>Name:</strong> {user.firstName}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>ID:</strong> {user._id}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default SignupFormComponent;