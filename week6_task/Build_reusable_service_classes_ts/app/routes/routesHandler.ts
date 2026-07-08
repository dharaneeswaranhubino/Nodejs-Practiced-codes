import { Router } from "express";
import * as controller from "../controllers/taskController";
import authMiddleware from "../middleware/authMiddleware";
const router=Router();

router.get("/",authMiddleware,controller.getAllTasks);
router.get("/:id",authMiddleware,controller.getSingleTask);
router.post("/",authMiddleware,controller.createTask);
router.put("/:id",authMiddleware,controller.updateTask);
router.delete("/:id",authMiddleware,controller.deleteTask);
router.patch("/:id/:status",authMiddleware,controller.updateStatus);

export default router;