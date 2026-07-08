import express from "express";
import {
  createProduct,
  getProducts,
  getProductWithUsers,
} from "../controllers/productController.js";

const router = express.Router();

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:id", getProductWithUsers);

export default router;