
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

const app = express();

// ✅ MIDDLEWARES
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/task", taskRoutes);

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/uploads", express.static("uploads"));
app.use("/api/proctor", require("./routes/proctor.routes"));





app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
module.exports = app;
