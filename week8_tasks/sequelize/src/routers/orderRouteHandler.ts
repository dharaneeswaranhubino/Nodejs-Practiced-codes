import express from "express";
import {
  buyProductController,
  cancelProductController,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/buy", buyProductController);
router.post("/cancel", cancelProductController);

export default router;