require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");

const menRouter = require("./src/routes/menRoute/menRouter");
const womenRouter = require("./src/routes/womenRoute/womenRouter");
const kidRouter = require("./src/routes/kidRoute/kidRouter");
const homeRouter = require("./src/routes/homeRoute/homeRouter");
const otherRouter = require("./src/routes/otherRoute/otherRouter");

const app = express();
const PORT = process.env.PORT || 2000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/men", menRouter);
app.use("/api/women", womenRouter);
app.use("/api/kid", kidRouter);
app.use("/api/home", homeRouter);
app.use("/api/others", otherRouter);


app.get("/", (req, res) => {
  res.send("MongoDB CRUD API Running");
});

connectDB();
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
