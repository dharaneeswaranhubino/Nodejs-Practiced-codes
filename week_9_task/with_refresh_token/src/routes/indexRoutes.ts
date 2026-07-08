import { Router } from "express";
import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
import roleRoutes from "./roleRoutes.js";
import permissionRoutes from "./permissionRoutes.js";

const router = Router();

//(public APIs) for public user
router.use("/auth", authRoutes);
//(protected APIs) for admin because admin can only have access to create the user and role
router.use("/user", userRoutes);
router.use("/role", roleRoutes);
router.use("/permission", permissionRoutes);

export default router;


// authMiddleware => token verify pannum
// roleMiddleware -> role check pannum
// routes -> API expose pannum