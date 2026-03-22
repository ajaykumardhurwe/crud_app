// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// const studentRoutes = require("./routes/studentRoutes");

// const app = express();

// app.use(cors());
// app.use(bodyParser.json());

// app.use("/api/students", studentRoutes);

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });






















const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

// 🔹 Log: Server starting
console.log("🚀 Initializing server...");

// 🔹 Middleware Logging
app.use((req, res, next) => {
  console.log("=================================");
  console.log("📌 Request Received");
  console.log("➡️ Method:", req.method);
  console.log("➡️ URL:", req.url);
  console.log("➡️ Headers:", req.headers);
  console.log("➡️ Body:", req.body);
  console.log("=================================");
  next();
});

// 🔹 Enable CORS
app.use(cors());
console.log("✅ CORS Enabled");

// 🔹 Parse JSON
app.use(bodyParser.json());
console.log("✅ Body Parser Enabled");

// 🔹 Route Mount Logging
console.log("🔗 Mounting /api/students routes...");
app.use("/api/students", studentRoutes);

console.log("stundesroutes" , studentRoutes);
// 🔹 Route Check
app.get("/", (req, res) => {
  console.log("🏠 Root route hit");
  res.send("Server is running...");
});

// 🔹 404 Logger
app.use((req, res) => {
  console.warn("⚠️ 404 - Route Not Found:", req.method, req.url);
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// 🔹 Error Logger
app.use((err, req, res, next) => {
  console.error("❌ Error Occurred");
  console.error("➡️ Message:", err.message);
  console.error("➡️ Stack:", err.stack);

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// 🔹 Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});