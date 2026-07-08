import type { NextFunction, Request, Response } from "express";
import TaskService from "../services/task.service.js";

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { tasks } = req.body;
        if (!tasks) {
            return res.status(404).json({ message: "task not found" })
        }
        const newTask = await TaskService.createTask({ tasks })
        res.status(201).json({ message: "task created", data: newTask })

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
}

export const getAllTask = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const allTasks = await TaskService.getAllTask();
        res.status(200).json({
            message: "data fetched",
            data: allTasks
        })

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
}

export const getSingleTask = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id);
        const getSingleTask = await TaskService.getTaskById(id);
        if (!getSingleTask) {
            return res.status(404).json({ message: `task Not foundfor this ${id}` })
        }
        res.status(200).json({ message: "task fetched successfully", data: getSingleTask });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
}

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id);
        const data = req.body;

        const updateTask = await TaskService.updateTask(id, data);
        if (!updateTask) {
            return res.status(404).json({ message: `cant update task for this ${id}` })
        }
        res.status(200).json({ message: "task updated successfully", data: updateTask });


    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });

    }
}

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id);
        const deletedTask = await TaskService.deleteTask(id);
        if (!deletedTask) {
            return res.status(404).json({ message: `can't delete task for this ${id}` })
        }
        res.status(200).json({ message: "task deleted", data: deletedTask });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });

    }
}