
const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 3000;

const taskRoutes = require("./routes/taskRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Management API");
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
