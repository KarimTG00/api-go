const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv").config();
const route = require("./routes/route");
const NotFound = require("./middlewares/NotFound");
const ErrorHandler = require("./middlewares/errorHandler");
const createDb = require("./db/createDb");
const cors = require("cors");

createDb();

const port = process.env.PORT || 3000;
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173", // origine de mon frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // si vous avez besoin de cookies ou d'autres informations d'authentification
  })
);

app.use("/", route);

app.use(NotFound);
app.use(ErrorHandler());

app.listen(port, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
