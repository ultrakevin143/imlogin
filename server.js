const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { createUserTable } = require("./models/auth-models");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

createUserTable()
  .then(() => console.log("Table has been created"))
  .catch((error) => console.log(error));

// Routes
app.use("/api/auth", require("./routes/auth-route"));

// Temp GET route for testing in browser
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
