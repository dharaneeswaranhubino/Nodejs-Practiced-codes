import type { Request, Response, NextFunction } from "express";
import taskService from "../services/task.service.js";
import { AppError } from "../utils/app.error.js";

export const createTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { tasks } = req.body;
    if (!tasks) {
      throw new AppError("Task not Found", 404);
    }
    const newTask = await taskService.createTask({tasks});
    res.status(201).json({
      message: "New Task is Created!!!",
      data: newTask,
    });
  } catch (err) {
    // res.status(404).json({ message: "Task not found!!!", data: err });
    next(err);
  }
};

export const getAllTasks = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const allTask = await taskService.getAllTasks();
    return res
      .status(200)
      .json({ message: "all tasks fetched", data: allTask });
  } catch (err) {
    // res.status(500).json({ message: "Internal server error", data: err });
    next(err);
  }
};

export const getTaskById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const task = await taskService.getTaskById(id);
    if (!task) {
      //   return res.status(404).json({ message: "Task Id not found" });
      throw new AppError("Task not Fount", 404);
    }
    res.status(200).json({ message: "Task fetched successfully", data: task });
  } catch (err) {
    // res.status(500).json({ message: "Internal server error", data: err });
    next(err);
  }
};
export const updateTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const tasksObj = req.body;
    const updatedTask = await taskService.updateTask(id, tasksObj);
    if (!updatedTask) {
      //   return res.status(404).json({ message: "Task not found" });
      throw new AppError("Task not Found", 404);
    }
    res
      .status(200)
      .json({ message: "Task Updated Successfully", data: updatedTask });
  } catch (err) {
    // res.status(500).json({ message: "Internal server error", data: err });
    next(err);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const deletedTask = await taskService.deleteTask(id);
    if (!deletedTask) {
      //   res.status(404).json({ message: "Task not found" });
      throw new AppError("Task not Found", 404);
    }
    res.status(200).json({ message: "Task deleted", data: deletedTask });
  } catch (err) {
    // res.status(500).json({ message: "Internal server error", data: err });
    next(err);
  }
};
