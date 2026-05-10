import React, { useEffect, useState } from "react";
import API from "./api";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import SpendingChart from "./components/SpendingChart";
import Insights from "./components/Insights";
import CategoryFilter from "./components/CategoryFilter";
import MonthlyTrend from "./components/MonthlyTrend";
import Prediction from "./components/Prediction";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("All");

  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data.transactions || []);
    } catch {
      setTransactions([]);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAdd = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const handleEdit = (updated) => {
    const updatedList = transactions.map((t) =>
      t.id === updated.id ? updated : t
    );
    setTransactions(updatedList);
  };

  const filteredTransactions =
    filter === "All"
      ? transactions
      : transactions.filter((t) => t.category === filter);


  return (
    <div className="container">
      <h1 className="title">💰 AI Finance Tracker</h1>

      {/* Summary */}
      <Summary transactions={transactions} />

      {/* Add Transaction */}
      <div className="card">
        <AddTransaction onAdd={handleAdd} />
      </div>

      {/* Filter */}
      <div className="card">
        <h3>Filter by Category</h3>
        <CategoryFilter
          transactions={transactions}
          selected={filter}
          onChange={setFilter}
        />
      </div>

      {/* Chart (use filtered data) */}
      <div className="card">
        <SpendingChart transactions={filteredTransactions} />
      </div>

      <div className="card">
        <MonthlyTrend transactions={transactions} />
      </div>

      <div className="card">
        <Prediction transactions={transactions} />
      </div>

      {/* Transactions */}
      <div className="card">
        <TransactionList
          transactions={filteredTransactions}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </div>

      {/* Insights */}
      <div className="card">
        <Insights transactions={transactions} />
      </div>
    </div>
  );
}

export default App;