const express = require("express");
const dotenv = require("dotenv").config();
const colors = require("colors");
const connectDB = require("./Config/db");
const taskRoutes = require("./routes/TaskRoutes");
const userRoutes = require("./routes/UserRoutes");
const cors = require("cors");
const bodyParser = require("body-parser");

connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/Task", taskRoutes);
app.use("/api/User", userRoutes);

const Port = process.env.Port;

app.listen(Port, () => console.log(`Server running on port ${Port}`));
