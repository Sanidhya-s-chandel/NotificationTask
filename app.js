require("dotenv").config();
require("./config/db.config");

const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json()); 
app.use(cors());

const notificationRoutes = require("./routes/notification.routes");

app.get("/", (req, res) => {
  res.send("This is the backend for Notification Task Application");
});

app.use("/api/notifications", notificationRoutes);

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});