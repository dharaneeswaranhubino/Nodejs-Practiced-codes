import { Router } from "express";
import tasksRoutes from "./routesHandler";

const router = Router()
router.use("/todos",tasksRoutes);
export default router;