import type { Request, Response } from "express";
import { OrderItemService } from "../service/orderItems.service.js";

const orderItemService = new OrderItemService();

// ✅ CREATE ORDER ITEM
export const createOrderItem = async (req: Request, res: Response) => {
  try {
    const item = await orderItemService.createOrderItem(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create order item",
      error,
    });
  }
};

// ✅ GET ALL ORDER ITEMS
export const getAllOrderItems = async (_req: Request, res: Response) => {
  try {
    const items = await orderItemService.getAllOrderItems();

    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch order items",
      error,
    });
  }
};

// ✅ GET ORDER ITEM BY ID
export const getOrderItemById = async (req: Request, res: Response) => {
  try {
    const item = await orderItemService.getOrderItemById(
      Number(req.params.id)
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Order item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch order item",
      error,
    });
  }
};

// ✅ UPDATE ORDER ITEM
export const updateOrderItem = async (req: Request, res: Response) => {
  try {
    const updated = await orderItemService.updateOrderItem(
      Number(req.params.id),
      req.body
    );

    if (!updated[0]) {
      return res.status(404).json({
        success: false,
        message: "Order item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order item updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update order item",
      error,
    });
  }
};

// ✅ DELETE ORDER ITEM
export const deleteOrderItem = async (req: Request, res: Response) => {
  try {
    const deleted = await orderItemService.deleteOrderItem(
      Number(req.params.id)
    );

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Order item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete order item",
      error,
    });
  }
};