const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "../data/transactions.json");

function normalizeStore(parsed) {
  if (Array.isArray(parsed)) {
    return { transactions: parsed };
  }
  if (parsed && Array.isArray(parsed.transactions)) {
    return parsed;
  }
  return { transactions: [] };
}

async function readData() {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return normalizeStore(JSON.parse(data));
  } catch {
    return { transactions: [] };
  }
}

async function writeData(data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

async function addTransaction(transaction) {
  const data = await readData();

  transaction.id = Date.now();

  data.transactions.push(transaction);

  await writeData(data);

  return transaction;
}

async function getTransactions() {
  const data = await readData();
  return data.transactions;
}

module.exports = {
  addTransaction,
  getTransactions,
};