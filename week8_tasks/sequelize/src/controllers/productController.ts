import type{ Request, Response } from "express";
import { ProductService } from "../service/productService.js";

const productService = new ProductService();

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.createProduct(req.body);
    res.json(product);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getProducts = async (_: Request, res: Response) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getProductWithUsers = async (req: Request, res: Response) => {
  try {
    const product = await productService.getProductWithUsers(
      Number(req.params.id)
    );
    res.json(product);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};