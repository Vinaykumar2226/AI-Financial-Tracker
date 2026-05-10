import React from "react";

function Insights({ transactions }) {
  if (transactions.length === 0) return null;

  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  const food = transactions
    .filter((t) => t.category === "Food")
    .reduce((sum, t) => sum + t.amount, 0);

  const foodPercent = ((food / total) * 100).toFixed(0);

  return (
    <div>
      <h2>AI Insights</h2>
      <p>You spent ₹{total} in total.</p>
      <p>{foodPercent}% of your spending is on food.</p>

      {foodPercent > 40 && (
        <p style={{ color: "red" }}>
          ⚠️ High food spending. Consider reducing eating out.
        </p>
      )}
    </div>
  );
}

export default Insights;