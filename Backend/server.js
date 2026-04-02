const express = require("express");
const cors = require("cors");

const app = express();

// ================= CONFIG =================
const PORT = 5000;

// ================= MIDDLEWARE =================
app.use(cors({
  origin: "*",   // allow all (you can restrict later)
}));
app.use(express.json());

// ================= ROUTES =================
const subjectRoutes = require("./routes/subjectRoutes");

// All APIs start with /api
app.use("/api", subjectRoutes);

// ================= HEALTH CHECK =================
app.get("/api", (req, res) => {
  res.send("🚀 Backend Server is Running Successfully");
});

// ================= ERROR HANDLER =================
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

// ================= START SERVER =================
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});