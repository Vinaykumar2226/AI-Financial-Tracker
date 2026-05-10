import React, { useState } from "react";
import API from "../api";
import "./AddTransaction.css";

function AddTransaction({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description || !amount) return;

    const res = await API.post("/transactions", {
      description,
      amount: Number(amount),
    });

    onAdd(res.data);

    setDescription("");
    setAmount("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <input
        placeholder="e.g. Swiggy order"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddTransaction;