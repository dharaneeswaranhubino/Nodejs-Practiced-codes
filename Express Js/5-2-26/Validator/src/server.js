import express from "express";
import { createValidationSchema } from "./utils/validationSchemas.mjs";
import { validationResult, matchedData, checkSchema } from "express-validator";
const app = express();
const PORT = 3001;

const users = [
  { id: 1, user_name: "DHarani" },
  { id: 2, user_name: "Guna" },
  { id: 3, user_name: "Sudhakar" },
  { id: 4, user_name: "Kumar" },
  { id: 5, user_name: "Hubino" },
];
app.use(express.json());

const getIndexById = (req, res, next) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).send({ msg: "Bad request, Invalid ID" });
  }
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return res.status(404).send({ msg: "User Not Found" });
  }
  req.userIndex = userIndex;
  next();
};

app.get("/", (req, res) => {
  res.status(200).send({ msg: "Hello DHarani!!!" });
});
app.get("/api/users", (req, res) => {
  res.status(200).send(users);
});
app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).send({ msg: "Bad request, Invalid ID" });
  }
  const user = users.find((user) => user.id === id);
  res.status(200).send(user);
});

app.post("/api/users", checkSchema(createValidationSchema), (req, res) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(400).send({ error: result.array() });
  }
  const body = matchedData(req);
  const newUsers = {
    id: users.length === 0 ? 1 : users[users.length - 1].id + 1,
    ...body,
  };
  users.push(newUsers);
  res.status(201).send(users);
});

app.put("/api/users/:id", getIndexById, (req, res) => {

  const { body, userIndex } = req;
  users[userIndex] = { id: users[userIndex].id, ...body };
  return res.status(201).send({ msg: "User details updated" });
});

app.patch("/api/users/:id", getIndexById, (req, res) => {

  const { body, userIndex } = req;

  users[userIndex] = { ...users[userIndex], ...body };
  return res.status(204).send({ msg: "User Details Updated" });
});

app.delete("/api/users/:id", getIndexById, (req, res) => {

  const { userIndex } = req;
  users.splice(userIndex, 1);
  res.status(200).send("User Detail Deleted");
});

app.listen(PORT, (err) => {
  if (err) {
    console.log("Bad Request, Invalid ID");
  }
  console.log(`server running on port ${PORT}`);
});
