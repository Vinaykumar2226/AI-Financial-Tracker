const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/transactions.json");

function readData() {
  if (!fs.existsSync(filePath)) return [];

  const data = fs.readFileSync(filePath);
  const parsed = JSON.parse(data);

  // ✅ Handle BOTH formats
  if (Array.isArray(parsed)) return parsed;

  if (parsed.transactions) return parsed.transactions;

  return [];
}

function writeData(data) {
  const payload = Array.isArray(data) ? { transactions: data } : data;
  fs.writeFileSync(filePath, JSON.stringify(payload, null, 2));
}

module.exports = { readData, writeData };