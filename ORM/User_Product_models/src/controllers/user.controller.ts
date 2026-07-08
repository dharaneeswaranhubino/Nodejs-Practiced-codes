import type { NextFunction, Request, Response } from "express";
import UserService from "../service/user.service.js";

export const createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            res.status(400).json({ message: "name, email and phone are required" });
            return;
        }
        const user = await UserService.createUser({ name, email, phone });
        res.status(201).json({ message: "User created successfully", data: user })

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err })
    }
}

export const getAllUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const users = await UserService.getAllUsers();
        res.status(200).json({ message: "Users fetched successfully", data: users });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err })

    }
}


export const getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id) || id <= 0) {
            res.status(400).json({ message: "Invalid ID: must be a positive number" });
            return;
        }

        const user = await UserService.getUserById(id);

        if (!user) {
            res.status(404).json({ message: `User with ID "${id}" not found` });
            return;
        }

        res.status(200).json({ message: "User fetched successfully", data: user });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err })

    }
};

export const getUserByEmail = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const email = req.params.email as string;

        if (!email) {
            res.status(400).json({ message: "Email is required" });
            return;
        }

        const user = await UserService.getUserByEmail(email);

        if (!user) {
            res.status(404).json({ message: `User with email "${email}" not found` });
            return;
        }

        res.status(200).json({ message: "User fetched successfully", data: user });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err })

    }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id) || id <= 0) {
            res.status(400).json({ message: "Invalid ID: must be a positive number" });
            return;
        }

        const { name, email, phone } = req.body;

        if (!name && !email && !phone) {
            res.status(400).json({ message: "At least one field (name, email, phone) is required to update" });
            return;
        }

        const updatedUser = await UserService.updateUser(id, { name, email, phone });

        if (!updatedUser) {
            res.status(404).json({ message: `User with ID "${id}" not found` });
            return;
        }

        res.status(200).json({ message: "User updated successfully", data: updatedUser });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err })

    }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id) || id <= 0) {
            res.status(400).json({ message: "Invalid ID: must be a positive number" });
            return;
        }

        const deletedUser = await UserService.deleteUser(id);

        if (!deletedUser) {
            res.status(404).json({ message: `User with ID "${id}" not found` });
            return;
        }

        res.status(200).json({ message: "User deleted successfully", data: deletedUser });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err })

    }
};
