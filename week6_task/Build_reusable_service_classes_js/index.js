require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./app/config/db");
const routes = require("./app/routes/indexRoute");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/api", routes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: "Something went wrong",
    message: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
});

db.query("SELECT 1")
  .then(() => {
    console.log("Db Connection succeeded");
    app.listen(process.env.PORT, (err) => {
      if (err) {
        console.log("some error occured");
      }
      console.log(`Server running on port 5000`);
    });
  })
  .catch((err) => {
    console.log(`db connection failed \n ${err}`);
  });
