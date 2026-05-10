import React from "react";
import "./Prediction.css";

function Prediction({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return <p>No data for prediction</p>;
  }

  // Group by month
  const monthlyData = {};

  transactions.forEach((t) => {
    const date = new Date(t.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (!monthlyData[key]) {
      monthlyData[key] = 0;
    }

    monthlyData[key] += t.amount;
  });

  const values = Object.values(monthlyData);
  const lastMonth = values[values.length - 1] || 0;
  const lastThree = values.slice(-3);
  const avg =
    lastThree.reduce((sum, v) => sum + v, 0) / lastThree.length;
  const trend = avg > lastMonth ? "increase" : "decrease";

  if (values.length === 0) return null;


  return (
    <div className="prediction">
      <h2>🔮 Prediction</h2>
      <h3>Next Month Expected Spending</h3>
      <h1>₹{Math.round(avg)}</h1>
      <p>📊 Spending likely to {trend} next month</p>

      <p style={{ color: "#666" }}>
        Based on your last {lastThree.length} months
      </p>
    </div>
  );
}

export default Prediction;