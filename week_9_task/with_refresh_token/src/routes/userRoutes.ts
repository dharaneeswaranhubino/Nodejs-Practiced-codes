import { Router } from "express";
import { UserController } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";

const router = Router();
const controller = new UserController();

router.post(
  "/create-user",
  authMiddleware,
  permissionMiddleware("create:user"),
  controller.createUser,
);

router.post(
  "/assign-role",
  authMiddleware,
  permissionMiddleware("assign:role"),
  controller.assignRole,
);

router.get(
  "/all-users",
  authMiddleware,
  permissionMiddleware("view:user"),
  controller.getAllUsers,
);

router.delete(
  "/users/:id",
  authMiddleware,
  permissionMiddleware("delete:user"),
  controller.deleteUser.bind(controller),
);

export default router;
