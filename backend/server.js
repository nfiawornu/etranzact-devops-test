const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: 5432
});

app.get("/api/health", (req, res) => res.send("OK"));

app.post("/api/pay", async (req, res) => {
  const { amount } = req.body;

  const result = await pool.query(
    "INSERT INTO transactions(amount,status) VALUES($1,'success') RETURNING *",
    [amount]
  );

  res.json({
    status: "success",
    transactionId: result.rows[0].id,
    amount
  });
});

app.get("/api/transactions", async (req, res) => {
  const result = await pool.query("SELECT * FROM transactions ORDER BY id DESC");
  res.json(result.rows);
});

app.listen(3000, () => console.log("Backend running on port 3000"));