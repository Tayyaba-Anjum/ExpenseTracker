import React from "react";

const Total = ({ total }) => {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "10px",
        borderTop: "1px solid #ccc",
        backgroundColor: "#0080ff",
        color: "white",
      }}
    >
      <h3>Total Expense: ₹{total}</h3>
    </div>
  );
};

export default Total;
