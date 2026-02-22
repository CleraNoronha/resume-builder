const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../client")));

// Only connect to MongoDB in production (not during Vercel build)
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log("MongoDB Connected"))
  .catch(err=>console.log("Mongo Error:", err));
}

app.use("/api/auth", require("./routes/auth"));
app.use("/api/resume", require("./routes/resume"));

// Handle all other routes by serving the index.html (for SPA)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// Export for Vercel
module.exports = app;

// Listen on localhost for local development
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
