import { Router } from "express";
import { PermissionController } from "../controllers/permissionController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";
import { validate } from "../middleware/validate.js";
import { assignPermissionSchema } from "../validators/permissionValidator.js";

const router = Router();
const controller = new PermissionController();

// View all permissions — admin only
router.get(
  "/all",
  authMiddleware,
  permissionMiddleware("view:role"),
  controller.getAllPermissions,
);

// View permissions of a specific role — admin only
router.get(
  "/role/:roleId",
  authMiddleware,
  permissionMiddleware("view:role"),
  controller.getRolePermissions,
);

// Assign permission to role — admin only
router.post(
  "/assign",
  authMiddleware,
  permissionMiddleware("edit:role"),
  validate(assignPermissionSchema),
  controller.assignPermission,
);

// Remove permission from role — admin only
router.delete(
  "/remove",
  authMiddleware,
  permissionMiddleware("edit:role"),
  validate(assignPermissionSchema),
  controller.removePermission,
);

export default router;