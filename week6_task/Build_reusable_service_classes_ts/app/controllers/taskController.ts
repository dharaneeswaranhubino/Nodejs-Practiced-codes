import { Request, Response, NextFunction } from "express";
import db from "../config/db";
import TaskService from "../services/taskService";
import ResponsiveService from "../services/responsiveService";

const service = new TaskService(db);

export const getAllTasks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const status = (req.query.status as string) || "";

    const task = await service.getAll(status, page, limit);

    if (!task.todos.length) {
      return ResponsiveService.error(res, "Tasks not found", 400);
    }

    ResponsiveService.success(res, task, "Tasks fetched successfully");
  } catch (err) {
    next(err);
  }
};
//-----------------
export const getSingleTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const task = await service.findById(id);
    
    if (!task) {
      return ResponsiveService.error(res, `Task not found for ${id}`, 400)
    }
    ResponsiveService.success(res, task, `Tasks fetched successfully for id:${id}`)
  } catch (err) {
    next(err);
  }
};

export const createTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { tasks } = req.body;
    if (!tasks) {
      return ResponsiveService.error(res, `Missing require fields : ${tasks}`, 400)
    }
    const [newTask] = await service.addTask(req.body);
    ResponsiveService.success(res, { insertedId: newTask.insertId }, "New Task Added");

  } catch (err) {
    next(err);
  }
};

export const updateTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [result] = await service.editTask(req.body, Number(req.params.id));
    if (result.affectedRows == 0) {
      return ResponsiveService.error(res, `Task Not Found for th given id ${req.params.id}`, 404)
    }
    ResponsiveService.success(res, null, `Task updated successfully`)
    console.log("edited");
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [taskId] = await service.deleteTask(Number(req.params.id));
    if (taskId.affectedRows == 0) {
      return ResponsiveService.error(res, `Data not found for the given id ${req.params.id}`, 404)
    }
    ResponsiveService.success(res, null, `task deleted successfully`);
  } catch (err) {
    next(err);
  }
};

export const updateStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const status = req.params.status;
    const id = req.params.id;

    const allowedStatus = ["pending", "completed", "rejected"];
    if (!allowedStatus.includes(String(status))) {
      return ResponsiveService.error(res, `Invalid status value`, 400);
    }

    const result = await service.updateTaskStatus(Number(id), String(status));
    ResponsiveService.success(res, null, `Status Updated`);
  } catch (err) {
    next(err);
  }
};
