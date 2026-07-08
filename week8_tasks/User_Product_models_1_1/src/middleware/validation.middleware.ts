import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js";
import {
  isValidEmail,
  isValidPhone,
  isValidPrice,
  isValidStock,
  isValidId,
} from "../utils/validation.js";

//FOR USER
// Validate creating a user
export const validateCreateUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { name, email, phone } = req.body;
  const errors: { field: string; message: string }[] = [];

  if (!name) errors.push({ field: "name", message: "Name is required" });
  if (!email) errors.push({ field: "email", message: "Email is required" });
  if (!phone) errors.push({ field: "phone", message: "Phone is required" });

  if (email && !isValidEmail(email)) {
    errors.push({
      field: "email",
      message: "Invalid email format. Example: user@example.com",
    });
  }

  if (phone && !isValidPhone(phone)) {
    errors.push({
      field: "phone",
      message: "Invalid phone. Must be 10-15 digits",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failed", 400, errors);
  }
  next();
};

// Validate updating a user
export const validateUpdateUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { name, email, phone } = req.body;
  const errors: { field: string; message: string }[] = [];

  if (!name && !email && !phone) {
    throw new AppError(
      "At least one field (name, email, phone) is required",
      400,
    );
  }

  if (email && !isValidEmail(email)) {
    errors.push({
      field: "email",
      message: "Invalid email format",
    });
  }

  if (phone && !isValidPhone(phone)) {
    errors.push({
      field: "phone",
      message: "Invalid phone. Must be 10-15 digits",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failed", 400, errors);
  }

  next();
};

// Validate ID parameter
export const validateUserId = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const id = req.params.id;
  if (!isValidId(id)) {
    throw new AppError("Invalid ID: must be a positive number", 400);
  }

  next();
};

//FOR PRODUCT
// Validate creating a product
export const validateCreateProduct = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { productName, description, price, stock, category } = req.body;
  const errors: { field: string; message: string }[] = [];

  if (!productName)
    errors.push({ field: "productName", message: "Product name is required" });
  if (!description)
    errors.push({ field: "description", message: "Description is required" });
  if (!price) errors.push({ field: "price", message: "Price is required" });
  if (stock === undefined)
    errors.push({ field: "stock", message: "Stock is required" });
  if (!category)
    errors.push({ field: "category", message: "Category is required" });

  if (price && !isValidPrice(price)) {
    errors.push({
      field: "price",
      message: "Invalid price. Must be between 0.01 and 999999.99",
    });
  }

  if (stock !== undefined && !isValidStock(stock)) {
    errors.push({
      field: "stock",
      message: "Invalid stock. Must be between 0 and 999999",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failed", 400, errors);
  }
  next();
};

// Validate updating a product
export const validateUpdateProduct = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { productName, description, price, stock, category } = req.body;
  const errors: { field: string; message: string }[] = [];

  if (
    !productName &&
    !description &&
    !price &&
    stock === undefined &&
    !category
  ) {
    throw new AppError("At least one field is required to update", 400);
  }

  if (price && !isValidPrice(price)) {
    errors.push({
      field: "price",
      message: "Invalid price. Must be between 0.01 and 999999.99",
    });
  }

  if (stock !== undefined && !isValidStock(stock)) {
    errors.push({
      field: "stock",
      message: "Invalid stock. Must be between 0 and 999999",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failed", 400, errors);
  }
  next();
};

// Validate product ID parameter
export const validateProductId = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const prodId = req.params.prodId;
  if (!isValidId(prodId)) {
    throw new AppError("Invalid ID: must be a positive number", 400);
  }
  next();
};
