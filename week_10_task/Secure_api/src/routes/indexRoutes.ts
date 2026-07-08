import { Router } from "express";
import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
import roleRoutes from "./roleRoutes.js";
import permissionRoutes from "./permissionRoutes.js";
import uploadRoutes from "./uploadRoutes.js";

const router = Router();

//(public APIs) for public user
router.use("/v1/auth", authRoutes);
//(protected APIs) for admin because admin can only have access to create the user and role
router.use("/v1/user", userRoutes);
router.use("/v1/role", roleRoutes);
router.use("/v1/permission", permissionRoutes);
router.use("/v1/upload", uploadRoutes);

export default router;


// authMiddleware => token verify pannum
// roleMiddleware -> role check pannum
// routes -> API expose pannum