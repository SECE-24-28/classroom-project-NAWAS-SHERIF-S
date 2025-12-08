import React, { useState } from "react";
const AdditionOperationComponent = () => {
  const [fruites, setFruites] = useState(["apple", "banana"]);
  const [newFruit, setNewFruit] = useState("");
  
  const addFruites = () => {
    if (newFruit.trim()) {
      const updatedFruits = [...fruites, newFruit];
      setFruites(updatedFruits);
      console.log("Fruits:", updatedFruits);
      setNewFruit("");
    }
  };
  
  return (
    <div>
      <h1>Fruits List</h1>
      <input 
        type="text" 
        value={newFruit}
        onChange={(e) => setNewFruit(e.target.value)}
        placeholder="Enter fruit name"
      />
      <button onClick={addFruites}>Add Fruit</button>
      <ul>
        {fruites.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};
export default AdditionOperationComponent;