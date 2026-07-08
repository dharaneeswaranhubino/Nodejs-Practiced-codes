import type { Request, Response } from "express";
import { OrderService } from "../service/order.service.js";

const orderService = new OrderService();

//CREATE ORDER
export const createOrder = async (req: Request, res: Response) => {
  try {
    const order = await orderService.createOrder(req.body);

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create order",
      error,
    });
  }
};
//Create order with products
export const createOrderWithProducts = async (req: Request, res: Response) => {
  try {
    const { userId, status, items } = req.body;
    // items: [{ productId: 1, quantity: 2, price: 999 }]

    const order = await orderService.createOrderWithProducts(userId, status, items);
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to create order", error });
  }
};

//Add products to existing order
export const addProductsToOrder = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const { items } = req.body;
    // items: [{ productId: 1, quantity: 2, price: 999 }]

    const order = await orderService.addProductsToOrder(orderId, items);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add products", error });
  }
};

//Remove products from order
export const removeProductsFromOrder = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const { productIds } = req.body;
    // productIds: [1, 2, 3]

    const order = await orderService.removeProductsFromOrder(orderId, productIds);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    res.status(200).json({ success: true, message: "Products removed from order" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to remove products", error });
  }
};

//GET ALL ORDERS
export const getAllOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await orderService.getAllOrders();

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error,
    });
  }
};

//GET ORDER BY ID
export const getOrderById = async (req: Request, res: Response) => {
  try {
    const order = await orderService.getOrderById(
      Number(req.params.id)
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch order",
      error,
    });
  }
};

//UPDATE ORDER
export const updateOrder = async (req: Request, res: Response) => {
  try {
    const updated = await orderService.updateOrder(
      Number(req.params.id),
      req.body
    );

    if (!updated[0]) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update order",
      error,
    });
  }
};

//DELETE ORDER
export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const deleted = await orderService.deleteOrder(
      Number(req.params.id)
    );

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete order",
      error,
    });
  }
};