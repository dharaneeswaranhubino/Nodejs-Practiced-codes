import { Router } from "express";
import { RoleController } from "../controllers/roleController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";
import { validate } from "../middleware/validate.js";
import { createRoleSchema } from "../validators/roleValidator.js";

const router = Router();
const controller = new RoleController();

router.post(
  "/create-role",
  authMiddleware,
  permissionMiddleware("create:role"),
  validate(createRoleSchema),
  controller.createRole,
); //we can also give like this roleMiddleware(["admin", "staff"]) based on our wishes to give access bro
router.get(
  "/all-roles",
  authMiddleware,
  permissionMiddleware("view:role"),
  controller.getAllRoles,
);

export default router;
