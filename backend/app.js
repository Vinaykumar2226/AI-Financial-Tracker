const express = require("express");
const cors = require("cors");

const app = express();

// Allow typical CRA dev servers
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3003"],
  })
);

app.use(express.json());

const transactionRoutes = require("./routes/transactions");
app.use("/transactions", transactionRoutes);

app.listen(3002, () => {
  console.log("Backend running on http://localhost:3002");
});