import React, { useState } from "react";

const UsestateformComponent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rollNo, setRollNo] = useState("");
  
  const submitthings = (e) => {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Roll No:", rollNo);
  };
  
  return (
    <div>
      <h1>Student Form</h1>
      <form onSubmit={submitthings}>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" onChange={(e) => setName(e.target.value)} />
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" id="email" onChange={(e) => setEmail(e.target.value)} />
        <br />
        <label htmlFor="rollNo">Roll No</label>
        <input type="text" id="rollNo" onChange={(e) => setRollNo(e.target.value)} />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
export default UsestateformComponent;