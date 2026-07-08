import express from "express";
import userRoutes from "./userRouteHandler.js";
import productRoutes from "./productRouteHandler.js";
import orderRoutes from "./orderRouteHandler.js";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);

export default router;