import type{ Request, Response } from "express";
import { OrderItemService } from "../service/orderItems.service.js";

const orderItemService = new OrderItemService();

export const createOrderItem = async (req: Request, res: Response) => {
  const item = await orderItemService.createOrderItem(req.body);
  res.status(201).json(item);
};

export const getAllOrderItems = async (req: Request, res: Response) => {
  const items = await orderItemService.getAllOrderItems();
  res.json(items);
};

export const getOrderItemById = async (req: Request, res: Response) => {
  const item = await orderItemService.getOrderItemById(Number(req.params.id));
  res.json(item);
};

export const deleteOrderItem = async (req: Request, res: Response) => {
  await orderItemService.deleteOrderItem(Number(req.params.id));
  res.json({ message: "Deleted successfully" });
};