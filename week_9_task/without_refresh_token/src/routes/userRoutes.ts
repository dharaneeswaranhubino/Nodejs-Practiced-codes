import { Router } from "express";
import { UserController } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { roleMiddleware } from "../middleware/roleMiddelware.js";

const router = Router();
const controller = new UserController();

router.post(
  "/create-user",
  authMiddleware,
  roleMiddleware(["admin"]),
  controller.createUser,
);

router.post(
  "/assign-role",
  authMiddleware,
  roleMiddleware(["admin"]),
  controller.assignRole,
);

router.get(
  "/all-users",
  authMiddleware,
  roleMiddleware(["admin"]),
  controller.getAllUsers,
);

export default router;
