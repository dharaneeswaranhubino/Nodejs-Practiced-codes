import { Router } from "express";
import taskRouter from "./user.routes.js";
import productRouter from "./product.routes.js";
import profileRouter from "./profile.routes.js";
import orderRouter from "./profile.routes.js";

const router = Router();

router.use("/user",taskRouter);
router.use("/product",productRouter);
router.use("/profile",profileRouter);
router.use("/order",orderRouter);

export default router;