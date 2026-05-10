const express = require("express");
const router = express.Router();
const axios = require("axios");
const fileService = require("../services/fileService");

const { readData, writeData } = require("../utils/fileHandler");

// Add transaction
router.post("/", async (req, res) => {
  try {
    const { description, amount } = req.body;

    // 🔥 Call AI service
    const aiRes = await axios.post("http://localhost:5000/categorize", {
      text: description,
    });

    const category = aiRes.data.category;

    const transaction = {
      description,
      amount,
      category,
      createdAt: new Date(),
    };

    const saved = await fileService.addTransaction(transaction);

    res.json(saved);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to save transaction" });
  }
});

// Get all
router.get("/", async (req, res) => {
  const transactions = await fileService.getTransactions();
  res.json({ transactions });
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id); // ✅ FIX

  let transactions = readData();

  transactions = transactions.filter((t) => t.id !== id);

  writeData(transactions);

  res.json({ message: "Deleted successfully" });
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id); // ✅ FIX
  const { description, amount } = req.body;

  let transactions = readData();

  const index = transactions.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Not found" });
  }

  transactions[index] = {
    ...transactions[index],
    description,
    amount,
  };

  writeData(transactions);

  res.json(transactions[index]);
});
module.exports = router;