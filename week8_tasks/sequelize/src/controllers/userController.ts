import type{ Request, Response } from "express";
import { UserService } from "../service/userService.js";

const userService = new UserService();

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.createUser(req.body);
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getUsers = async (_: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getUserWithProducts = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserWithProducts(
      Number(req.params.id)
    );
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};