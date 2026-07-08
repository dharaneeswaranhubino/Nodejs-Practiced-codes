// import { Router } from "express";
// import { AuthController } from "../controllers/authController.js";
// import { authMiddleware } from "../middleware/authMiddelware.js";
// import { upload } from "../config/multer.js";
// import { authLimiter } from "../config/rateLimit.js";
// import { loginSchema, refreshSchema, registerSchema } from "../validators/authValidator.js";
// import { validate } from "../middleware/validate.js";

// const router = Router();
// const controller = new AuthController();

// router.post("/register", authLimiter,upload.single("profilePicture"), validate(registerSchema), controller.register.bind(controller));
// router.post("/login", authLimiter, validate(loginSchema), controller.login.bind(controller));
// router.post("/refresh", authLimiter, validate(refreshSchema), controller.refresh.bind(controller));
// router.post("/logout", authMiddleware, controller.logout.bind(controller));

// export default router;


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



import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddelware.js";
import { upload } from "../config/multer.js";
import { authLimiter } from "../config/rateLimit.js";
import { loginSchema, refreshSchema, registerSchema } from "../validators/authValidator.js";
import { validate } from "../middleware/validate.js";

const router = Router();
const controller = new AuthController();

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               profilePicture:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Bad request
 */
router.post("/register", authLimiter, upload.single("profilePicture"), validate(registerSchema), controller.register.bind(controller));

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       401:
 *         description: Invalid credentials
 */
router.post("/login", authLimiter, validate(loginSchema), controller.login.bind(controller));

/**
 * @swagger
 * /api/v1/auth/refresh:
 *   post:
 *     summary: Refresh access token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: New access token returned
 *       401:
 *         description: Invalid or expired refresh token
 */
router.post("/refresh", authLimiter, validate(refreshSchema), controller.refresh.bind(controller));

/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     summary: Logout user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/logout", authMiddleware, controller.logout.bind(controller));

export default router;