const express = require("express");
const app = express();

const db = require("./db"),
  employeeRoutes = require("./controllers/employeesController");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/employees", employeeRoutes);

app.use((err, req, res, next) => {
  // console.log("error log",err);
  // res.status(err.status || 500).send(`somthing went wrong here`)
  res.status(err.status || 500).send({
    error: "Something went wrong here",
    message: err.message, // ← This shows the error to the user
    stack: err.stack, // ← Remove in production
  });
});

//first make sure the db connected successfully,
// then start the express server.
db.query("SELECT 1")
  // .then(data => console.log(data)
  .then(() => {
    console.log(`db connection succeeded`);
    app.listen(3000, (err) => {
      if (err) {
        res.send(err.message);
      }
      console.log(`server running on port 3000`);
    });
  })
  .catch((err) => console.log(`db connection failed \n ${err}`));
