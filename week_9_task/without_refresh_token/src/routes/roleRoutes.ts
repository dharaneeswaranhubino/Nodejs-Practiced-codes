import { Router } from "express";
import { RoleController } from "../controllers/roleController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { roleMiddleware } from "../middleware/roleMiddelware.js";

const router = Router();
const controller = new RoleController();

router.post(
  "/create-role",
  authMiddleware,
  roleMiddleware(["admin"]),
  controller.createRole,
); //we can also give like this roleMiddleware(["admin", "staff"]) based on our wishes to give access bro
router.get(
  "/all-roles",
  authMiddleware,
  roleMiddleware(["admin"]),
  controller.getAllRoles,
);

export default router;
