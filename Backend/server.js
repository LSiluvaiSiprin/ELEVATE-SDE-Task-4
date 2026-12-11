require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing. Add it to your .env file.");
}

app.use(cors({
  origin: process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",").map((item) => item.trim())
    : true
}));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "CredVault API is running",
    version: "1.0.0"
  });
});

app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/certificates", require("./routes/certificateRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "API route not found" });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate record. Please retry."
    });
  }
  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`CredVault API running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  });
