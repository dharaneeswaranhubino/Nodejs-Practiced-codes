import { Router } from "express";
import taskRouter from "./user.routes.js";
import productRouter from "./product.routes.js";
import profileRouter from "./profile.routes.js";
import orderRouter from "./order.routes.js";
import orderItemsRouter from "./orderItems.routes.js"

const router = Router();

router.use("/user",taskRouter);
router.use("/product",productRouter);
router.use("/profile",profileRouter);
router.use("/order",orderRouter);
router.use("/order-items",orderItemsRouter);

export default router;