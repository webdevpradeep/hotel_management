import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Client } from "pg";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// 🟦 Database Connection Function (No Pool)
async function connectDB() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  await client.connect();
  return client;
}

// ==========================
//        ROUTES
// ==========================

// 🟩 1. Signup API
app.post("/api/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const client = await connectDB();

    const result = await client.query(
      "INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING *",
      [name, email, password]
    );

    await client.end();

    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟩 2. Login API
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const client = await connectDB();

    const result = await client.query(
      "SELECT * FROM users WHERE email=$1 AND password=$2",
      [email, password]
    );

    await client.end();

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid login" });
    }

    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟩 3. Get all rooms
app.get("/api/rooms", async (req, res) => {
  try {
    const client = await connectDB();
    const result = await client.query("SELECT * FROM rooms");

    await client.end();

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟩 4. Book room
app.post("/api/book", async (req, res) => {
  const { room_id, user_id, checkin, checkout } = req.body;

  try {
    const client = await connectDB();

    const result = await client.query(
      "INSERT INTO bookings(room_id, user_id, checkin, checkout) VALUES($1, $2, $3, $4) RETURNING *",
      [room_id, user_id, checkin, checkout]
    );

    await client.end();

    res.json({ success: true, booking: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟩 5. Admin – get all bookings
app.get("/api/admin/bookings", async (req, res) => {
  try {
    const client = await connectDB();
    const result = await client.query("SELECT * FROM bookings");

    await client.end();

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==============================
//       SERVER START
// ==============================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
