import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function MonthlyTrend({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return <p>No data available</p>;
  }

  // Group by month
  const monthlyData = {};

  transactions.forEach((t) => {
    const date = new Date(t.createdAt);
    const month = date.toLocaleString("default", { month: "short" });

    if (!monthlyData[month]) {
      monthlyData[month] = 0;
    }

    monthlyData[month] += t.amount;
  });

  const data = Object.keys(monthlyData).map((month) => ({
    month,
    amount: monthlyData[month],
  }));

  return (
    <div>
      <h2>📈 Monthly Spending Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#4cafef" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyTrend;