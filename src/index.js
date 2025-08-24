const express = require("express");
const { ServerConfig } = require("./config");
const apiRoutes = require("./routes");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", apiRoutes);

// Health check route
app.get("/", (req, res) => {
  res.json({ message: "Flight Booking API is running!" });
});

app.listen(ServerConfig.PORT, () => {
  console.log(`Server is running on port ${ServerConfig.PORT}`);
});
