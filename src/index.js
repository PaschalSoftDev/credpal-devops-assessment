const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Basic logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: new Date() });
});

app.get("/status", (req, res) => {
  res.status(200).json({ status: "running", service: "credpal-node-app" });
});

app.post("/process", (req, res) => {
  const data = req.body;
  // Simulate processing
  res.status(200).json({ message: "Data processed successfully", data });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
