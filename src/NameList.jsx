import React, { useState } from "react";

function NameList() {
  const names = ["Apple", "Banana", "Cherry", "Mango"];
  const [selectedName, setSelectedName] = useState(null);

  const handleClick = (name) => {
    setSelectedName(name);
  };

  return (
    <div
      style={{
        maxWidth: "300px",
        margin: "40px auto",
        textAlign: "center",
      }}
    >
      <h2>Fruit List</h2>

      {names.map((name, index) => (
        <div
          key={index}
          onClick={() => handleClick(name)}
          style={{
            padding: "10px",
            marginBottom: "5px",
            border: "1px solid #aaa",
            borderRadius: "4px",
            cursor: "pointer",
            backgroundColor:
              name === selectedName ? "#f0f8ff" : "#fff",
          }}
        >
          {name}
        </div>
      ))}

      {selectedName && (
        <h3 style={{ marginTop: "20px" }}>
          Selected Fruit: {selectedName}
        </h3>
      )}
    </div>
  );
}

export default NameList;