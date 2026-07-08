import { Router } from "express";
import { users } from "../ConstantDatas/userData.mjs";
import { userValidationSchema } from "../utils/validationSchema.mjs";
import { checkSchema, validationResult, matchedData } from "express-validator";
import { getUserIndexById } from "../utils/middlewares.mjs";

const router = Router();

router.get("/api/users", (req, res) => {
  res.send(users);
});

router.post("/api/users", checkSchema(userValidationSchema), (req, res) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(400).send({ error: result.array() });
  }
  const body = matchedData(req);
  const user = {
    id: users.length === 0 ? 1 : users[users.length - 1].id + 1,
    ...body,
  };
  users.push(user);
  res.status(201).send({ msg: "User data created" });
});

router.put("/api/users/:id", getUserIndexById, (req, res) => {
  const { body, userIndex } = req;
  users[userIndex] = { id: users[userIndex].id, ...body };
  return res.status(201).send({ msg: "User details updated" });
});

router.patch("/api/users/:id", getUserIndexById, (req, res) => {

  const { body, userIndex } = req;
  users[userIndex] = { ...users[userIndex], ...body };
  return res.status(204).send(userIndex);
//   return res.status(204).send({ msg: "User Details Updated" });
});

router.delete("/api/users/:id", getUserIndexById, (req, res) => {

  const { userIndex } = req;
  users.splice(userIndex, 1);
  res.status(200).send("User Detail Deleted");
});

export default router;
