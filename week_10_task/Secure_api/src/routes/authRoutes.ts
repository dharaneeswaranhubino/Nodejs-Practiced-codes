import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { authLimiter } from "../config/rateLimit.js";
import { loginSchema, refreshSchema, registerSchema } from "../validators/authValidator.js";
import { validate } from "../middleware/validate.js";

const router = Router();
const controller = new AuthController();

router.post("/register", authLimiter, validate(registerSchema), controller.register);
router.post("/login", authLimiter, validate(loginSchema), controller.login);
router.post("/refresh", authLimiter, validate(refreshSchema), controller.refresh);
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
