import React from "react";
import "./Summary.css";

function Summary({ transactions }) {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="summary">
      <h2>Total Spending</h2>
      <h1>₹{total}</h1>
    </div>
  );
}

export default Summary;