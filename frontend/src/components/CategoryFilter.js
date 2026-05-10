import React from "react";
import "./CategoryFilter.css";

const categories = [
  "All",
  "Food",
  "Travel",
  "Bills",
  "Entertainment",
  "Shopping",
  "Others",
];

function CategoryFilter({ transactions, selected, onChange }) {
  // Count transactions per category
  const counts = {};

  transactions.forEach((t) => {
    counts[t.category] = (counts[t.category] || 0) + 1;
  });

  return (
    <div className="filter-container">
      {categories.map((cat) => {
        const count =
          cat === "All"
            ? transactions.length
            : counts[cat] || 0;

        return (
          <button
            key={cat}
            className={`chip ${selected === cat ? "active" : ""}`}
            onClick={() => onChange(cat)}
          >
            {cat} ({count})
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;