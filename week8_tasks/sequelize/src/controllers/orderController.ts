import type{ Request, Response } from "express";
import { OrderService } from "../service/orderService.js";

const orderService = new OrderService();

export const buyProductController = async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;

    const result = await orderService.buyProduct(
      userId,
      productId,
      quantity
    );

    res.status(200).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const cancelProductController = async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;

    const result = await orderService.cancelProduct(
      userId,
      productId,
      quantity
    );

    res.status(200).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};