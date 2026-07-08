import { Router } from "express";
import { createUser, deleteUser, getAllUsers, getUserByEmail, getUserById, updateUser } from "../controllers/user.controller.js";
import { validateCreateUser, validateUpdateUser, validateUserId } from "../middleware/validation.middleware.js";
const router = Router();
router.post("/", validateCreateUser, createUser);
router.get("/", getAllUsers);
router.get("/:id", validateUserId, getUserById);
router.get("/email/:email", getUserByEmail);
router.put("/:id", validateUpdateUser, updateUser);
router.delete("/:id", validateUserId, deleteUser);
export default router;
//# sourceMappingURL=user.routes.js.map