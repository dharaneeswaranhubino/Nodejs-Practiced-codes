import express from "express";
import {
  createOrder,
  createOrderWithProducts,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  addProductsToOrder,      
  removeProductsFromOrder, 
} from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", createOrder);
router.post("/with-products", createOrderWithProducts);  
router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.put("/:id", updateOrder);
router.post("/:id/add-products", addProductsToOrder);    
router.delete("/:id/remove-products", removeProductsFromOrder);
router.delete("/:id", deleteOrder);

export default router;