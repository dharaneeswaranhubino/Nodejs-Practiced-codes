import express from "express";
import {
  createUser,
  getUsers,
  getUserWithProducts,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUserWithProducts);

export default router;