import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

const CMC_API_KEY = process.env.VITE_CMC_API_KEY;

// -----------------------------
// /api/coins → latest coins
// -----------------------------
app.get("/api/coins", async (req, res) => {
  try {
    const limit = 100; // number of coins to fetch
    const response = await fetch(
      `https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?limit=${limit}`,
      { headers: { "X-CMC_PRO_API_KEY": CMC_API_KEY } }
    );

    if (!response.ok) {
      const text = await response.text();
      return res.status(response.status).send(text);
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error fetching latest coins:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// --------------------------------------------
// /api/coins/historical → OHLCV / sparklines
// --------------------------------------------
// app.get("/api/coins/historical", async (req, res) => {
//   try {
//     const limit = 10; // top N coins for sparklines
//     const endDate = new Date();
//     const startDate = new Date();
//     startDate.setDate(endDate.getDate() - 7); // last 7 days

//     // Step 1: Get top N coins IDs
//     const coinsRes = await fetch(
//       `https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?limit=${limit}`,
//       { headers: { "X-CMC_PRO_API_KEY": CMC_API_KEY } }
//     );

//     if (!coinsRes.ok) {
//       const text = await coinsRes.text();
//       return res.status(coinsRes.status).send(text);
//     }

//     const coinsData = await coinsRes.json();
//     const coinIds = coinsData.data?.map((c) => c.id).join(",");
//     if (!coinIds) return res.status(500).json({ error: "No coins found" });

//     // Step 2: Fetch historical OHLCV data
//     const histRes = await fetch(
//       `https://pro-api.coinmarketcap.com/v1/cryptocurrency/ohlcv/historical?id=${coinIds}&time_start=${startDate.toISOString()}&time_end=${endDate.toISOString()}&interval=hourly`,
//       { headers: { "X-CMC_PRO_API_KEY": CMC_API_KEY } }
//     );

//     if (!histRes.ok) {
//       const text = await histRes.text();
//       return res.status(histRes.status).send(text);
//     }

//     const historicalData = await histRes.json();
//     res.json(historicalData);
//   } catch (err) {
//     console.error("Error fetching historical data:", err);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
