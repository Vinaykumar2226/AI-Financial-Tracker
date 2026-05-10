import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#4caf50", "#ff9800", "#f44336", "#3f51b5", "#9c27b0"];

function SpendingChart({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return <p>No data available</p>;
  }

  const dataMap = {};

  transactions.forEach((t) => {
    if (!dataMap[t.category]) {
      dataMap[t.category] = 0;
    }
    dataMap[t.category] += t.amount;
  });

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ width: 350, height: 300 }}>
        <PieChart width={350} height={300}>
          <Pie
            data={data}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}

export default SpendingChart;