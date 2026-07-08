import { Router } from "express";
import taskRouter from "./user.routes.js";

const router = Router();

router.use("/User",taskRouter);

export default router;