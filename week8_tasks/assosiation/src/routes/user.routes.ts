import { Router } from "express";
import {
    createUser, deleteUser, getAllUsers,
    getUserByEmail, getUserById, updateUser,
    createUserProduct
} from "../controllers/user.controller.js";
import { validateCreateUser, validateUpdateUser, validateUserId } from "../middleware/validation.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";


const router = Router();

router.post("/", validateCreateUser, createUser);
router.use(authMiddleware);
router.get("/", getAllUsers);
router.get("/email/:email", getUserByEmail);

router.post("/:id/products", validateUserId, createUserProduct);

router.get("/:id", validateUserId, getUserById);
router.put("/:id", validateUpdateUser, updateUser);
router.delete("/:id", validateUserId, deleteUser);

export default router;