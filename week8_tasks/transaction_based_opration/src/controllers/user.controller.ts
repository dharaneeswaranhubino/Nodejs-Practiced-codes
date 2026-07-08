import type { NextFunction, Request, Response } from "express";
import UserService from "../service/user.service.js";

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { name, email, phone } = req.body;
    const user = await UserService.createUser({ name, email, phone });
    res.status(201).json({ message: "User created successfully", data: user });
  } catch (err) {
    next(err);
  }
};

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search as string;
    // ?page=1&limit=5 -> Get first page
    // ?search=Sudhakar -> Search user
    // ?page=1&limit=5&search=Sudhakar -> Pagination + Search
    const users = await UserService.getAllUsers(page, limit, search);
    // res.cookie("user","admin",{maxAge:60000, signed:true});
    res
      .status(200)
      .json({ message: "Users fetched successfully", data: users });
  } catch (err) {
    next(err);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const user = await UserService.getUserById(id);
    res.status(200).json({ message: "User fetched successfully", data: user });
  } catch (err) {
    next(err);
  }
};

export const getUserByEmail = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const email = req.params.email as string;
    const user = await UserService.getUserByEmail(email);
    res.status(200).json({ message: "User fetched successfully", data: user });
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const { name, email, phone } = req.body;
    const updatedUser = await UserService.updateUser(id, {
      name,
      email,
      phone,
    });
    res
      .status(200)
      .json({ message: "User updated successfully", data: updatedUser });
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const deletedUser = await UserService.deleteUser(id);
    res
      .status(200)
      .json({ message: "User deleted successfully", data: deletedUser });
  } catch (err) {
    next(err);
  }
};
