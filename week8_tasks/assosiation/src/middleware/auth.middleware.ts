import { AppError, isAppError } from "../utils/appError.js";
import type { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js"

export interface ErrorResponse {
  status: "error" | "success";
  statusCode: number;
  message: string;
  errors?: { field?: string; message: string }[];
  timestamp: string;
  path?: string;
}

export const globalErrorHandler = async (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const timestamp = new Date().toISOString();
  const path = req.path;

  // If it's an AppError (our custom error)
  if (isAppError(err)) {
    const response: ErrorResponse = {
      status: "error",
      statusCode: err.statusCode,
      message: err.message,
      timestamp,
      path,
    };

    if (err.errors && err.errors.length > 0) {
      response.errors = err.errors;
    }
    return res.status(err.statusCode).json(response);
  }

  // Handle Sequelize validation errors
  if (err.name === "SequelizeValidationError") {
    const validationErrors = err.errors.map(
      (e: any) => ({
        field: e.path,
        message: e.message,
      })
    );

    const response: ErrorResponse = {
      status: "error",
      statusCode: 400,
      message: "Validation error",
      errors: validationErrors,
      timestamp,
      path,
    };
    return res.status(400).json(response);
  }

  // Handle Sequelize unique constraint errors
  if (err.name === "SequelizeUniqueConstraintError") {
    const response: ErrorResponse = {
      status: "error",
      statusCode: 409,
      message: "Resource already exists",
      timestamp,
      path,
    };
    return res.status(409).json(response);
  }

  // Handle database errors
  if (err.name === "SequelizeDatabaseError") {
    console.log("Database Error:", err);

    const response: ErrorResponse = {
      status: "error",
      statusCode: 500,
      message: "Database error occurred",
      timestamp,
      path,
    };
    return res.status(500).json(response);
  }

  // Handle all other errors (unknown)
  console.log("Unexpected Error:", err);

  const response: ErrorResponse = {
    status: "error",
    statusCode: err.statusCoce || 500,
    message: err.message || "Internal server error",
    timestamp,
    path,
  };

  res.status(err.statusCode || 500).json(response);
};

// 404 Not Found Handler (must be last)
export const notFoundHandler = (req: Request, res: Response) => {
  const response: ErrorResponse = {
    status: "error",
    statusCode: 404,
    message: `Route ${req.path} not found`,
    timestamp: new Date().toISOString(),
    path: req.path,
  };
  res.status(404).json(response);
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const password = req.headers["password"];

  if (!password) {
    res.status(400).json({ message: "password required" });
  }
  if (password !== env.AUTH_PASSWORD) {
    res.status(404).json({ message: "invalid password" });
  }
  next();
}