const express = require("express");
const router = express.Router();
const controller = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware")

router.get("/",authMiddleware,controller.getAllTasks);
router.get("/:id",authMiddleware,controller.getSingleTask);
router.post("/",authMiddleware,controller.createTask);
router.put("/:id",authMiddleware,controller.updateTask);
router.delete("/:id",authMiddleware,controller.deleteTask);
router.patch("/:id/:status",authMiddleware,controller.updateStatus);

module.exports = router;