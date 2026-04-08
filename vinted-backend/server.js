const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/vinted");

const userRoutes = require("./routes/user");
const offerRoutes = require("./routes/offers");

app.use(userRoutes);
app.use(offerRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Vinted en ligne" });
});

app.post("/test", (req, res) => {
  res.json({ message: "POST marche !" });
});

app.all(/.*/, (req, res) => {
  res.status(404).json({ message: "This route does not exist" });
});

app.listen(3000, () => {
  console.log("Server started");
});
