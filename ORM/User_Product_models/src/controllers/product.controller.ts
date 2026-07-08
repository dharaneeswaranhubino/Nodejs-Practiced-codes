import type { NextFunction, Request, Response } from "express";
import ProductService from "../service/product.service.js";

export const createProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { productName, description, price, stock, category, imageUrl, isActive } = req.body;

        if (!productName || !description || !price || !stock || !category) {
            res.status(400).json({ message: "productName, description, price, stock and category are required" });
            return;
        }

        const product = await ProductService.createProduct({ productName, description, price, stock, category, imageUrl, isActive });
        res.status(201).json({ message: "Product created successfully", data: product });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
};

export const getAllProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const products = await ProductService.getAllProducts();
        res.status(200).json({ message: "Products fetched successfully", data: products });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
};

export const getProductById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const prodId = Number(req.params.prodId);

        if (isNaN(prodId) || prodId <= 0) {
            res.status(400).json({ message: "Invalid ID: must be a positive number" });
            return;
        }

        const product = await ProductService.getProductById(prodId);

        if (!product) {
            res.status(404).json({ message: `Product with ID "${prodId}" not found` });
            return;
        }

        res.status(200).json({ message: "Product fetched successfully", data: product });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
};

export const getProductByCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const category = req.params.category as string;

        if (!category) {
            res.status(400).json({ message: "Category is required" });
            return;
        }

        const products = await ProductService.getProductByCategory(category);

        if (products.length === 0) {
            res.status(404).json({ message: `No products found in category "${category}"` });
            return;
        }

        res.status(200).json({ message: "Products fetched successfully", data: products });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const prodId = Number(req.params.prodId);

        if (isNaN(prodId) || prodId <= 0) {
            res.status(400).json({ message: "Invalid ID: must be a positive number" });
            return;
        }

        const { productName, description, price, stock, category, imageUrl, isActive } = req.body;

        if (!productName && !description && !price && !stock && !category && !imageUrl && isActive === undefined) {
            res.status(400).json({ message: "At least one field is required to update" });
            return;
        }

        const updatedProduct = await ProductService.updateProduct(prodId, { productName, description, price, stock, category, imageUrl, isActive });

        if (!updatedProduct) {
            res.status(404).json({ message: `Product with ID "${prodId}" not found` });
            return;
        }

        res.status(200).json({ message: "Product updated successfully", data: updatedProduct });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const prodId = Number(req.params.prodId);

        if (isNaN(prodId) || prodId <= 0) {
            res.status(400).json({ message: "Invalid ID: must be a positive number" });
            return;
        }

        const deletedProduct = await ProductService.deleteProduct(prodId);

        if (!deletedProduct) {
            res.status(404).json({ message: `Product with ID "${prodId}" not found` });
            return;
        }

        res.status(200).json({ message: "Product deleted successfully", data: deletedProduct });

    } catch (err) {
        res.status(500).json({ message: "Internal server error", data: err });
    }
};