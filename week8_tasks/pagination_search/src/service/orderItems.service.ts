import { OrderItems } from "../models/orderItems.model.js";

export class OrderItemService {

  async createOrderItem(data: any) {
    return await OrderItems.create(data);
  }

  async getAllOrderItems() {
    return await OrderItems.findAll();
  }

  async getOrderItemById(id: number) {
    return await OrderItems.findByPk(id);
  }

  async updateOrderItem(id: number, data: any) {
    return await OrderItems.update(
      {
        ...data,
        updatedAt: new Date(),
      },
      { where: { id } }
    );
  }

  async deleteOrderItem(id: number) {
    return await OrderItems.destroy({ where: { id } });
  }
}