import { Router } from "express";
import { createProduct, deleteProduct, getAllProducts, getProductByCategory, getProductById, updateProduct } from "../controllers/product.controller.js";
import { validateCreateProduct, validateUpdateProduct, validateProductId } from "../middleware/validation.middleware.js";
const router = Router();
router.post("/", validateCreateProduct, createProduct);
router.get("/", getAllProducts);
router.get("/:prodId", validateProductId, getProductById);
router.get("/category/:category", getProductByCategory);
router.put("/:prodId", validateUpdateProduct, updateProduct);
router.delete("/:prodId", validateProductId, deleteProduct);
export default router;
//# sourceMappingURL=product.routes.js.map