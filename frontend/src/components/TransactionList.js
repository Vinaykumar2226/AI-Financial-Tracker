import React, { useState } from "react";
import API from "../api";
import "./TransactionList.css";

function TransactionList({ transactions, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editAmount, setEditAmount] = useState("");

  const handleDelete = async (id) => {
    await API.delete(`/transactions/${id}`);
    onDelete(id);
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setEditText(t.description);
    setEditAmount(t.amount);
  };

  const saveEdit = async (id) => {
    const res = await API.put(`/transactions/${id}`, {
      description: editText,
      amount: Number(editAmount),
    });

    onEdit(res.data);
    setEditingId(null);
  };

  return (
    <div>
      <h2>Transactions</h2>

      {transactions.map((t) => (
        <div className="transaction" key={t.id}>
          {editingId === t.id ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <input
                value={editAmount}
                type="number"
                onChange={(e) => setEditAmount(e.target.value)}
              />
              <button onClick={() => saveEdit(t.id)}>Save</button>
            </>
          ) : (
            <>
              <div>
                <strong>{t.description}</strong>
                <p className="category">{t.category}</p>
              </div>

              <div>₹{t.amount}</div>

              <div>
                <button onClick={() => startEdit(t)}>✏️</button>
                <button onClick={() => handleDelete(t.id)}>🗑️</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TransactionList;