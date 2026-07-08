import type { NextFunction, Request, Response } from "express";
import ProductService from "../service/product.service.js";

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      productName,
      description,
      price,
      stock,
      category,
      userId,
      imageUrl,
      isActive,
    } = req.body;
    const product = await ProductService.createProduct({
      productName,
      description,
      price,
      stock,
      category,
      userId,
      imageUrl,
      isActive,
    });
    res
      .status(201)
      .json({ message: "Product created successfully", data: product });
  } catch (err) {
    next(err);
  }
};

export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const products = await ProductService.getAllProducts();
    res
      .status(200)
      .json({ message: "Products fetched successfully", data: products });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const prodId = Number(req.params.prodId);
    const product = await ProductService.getProductById(prodId);
    res
      .status(200)
      .json({ message: "Product fetched successfully", data: product });
  } catch (err) {
    next(err);
  }
};

export const getProductByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const category = req.params.category as string;
    const products = await ProductService.getProductByCategory(category);
    res
      .status(200)
      .json({ message: "Products fetched successfully", data: products });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const prodId = Number(req.params.prodId);
    const {
      productName,
      description,
      price,
      stock,
      category,
      imageUrl,
      isActive,
    } = req.body;
    const updatedProduct = await ProductService.updateProduct(prodId, {
      productName,
      description,
      price,
      stock,
      category,
      imageUrl,
      isActive,
    });
    res
      .status(200)
      .json({ message: "Product updated successfully", data: updatedProduct });
  } catch (err) {
    next(err);
  }
};


export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const prodId = Number(req.params.prodId);
    const deletedProduct = await ProductService.deleteProduct(prodId);
    res
      .status(200)
      .json({ message: "Product deleted successfully", data: deletedProduct });
  } catch (err) {
    next(err);
  }
};
