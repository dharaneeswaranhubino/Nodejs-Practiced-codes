import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";

const router = Router();
const controller = new AuthController();

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/refresh", controller.refresh);
router.post("/logout", authMiddleware, controller.logout);

export default router;


// User clicks logout
//    ↓
// Frontend calls /api/auth/logout
//    ↓
// authMiddleware → get userId from token
//    ↓
// AuthService.logout()
//    ↓
// DB → refreshToken = null
//    ↓
// User fully logged out 
