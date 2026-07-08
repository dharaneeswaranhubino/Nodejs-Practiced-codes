import { Router } from "express";
import taskRouter from "./user.routes.js";
import productRouter from "./product.routes.js";
const router = Router();
router.use("/User", taskRouter);
router.use("/product", productRouter);
export default router;
//# sourceMappingURL=index.routes.js.map