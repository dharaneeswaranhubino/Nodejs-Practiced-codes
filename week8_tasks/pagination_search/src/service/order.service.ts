import { Orders, type OrderCreationAttribute } from "../models/order.model.js";

type UpdateOrderData = Partial<OrderCreationAttribute>;

export class OrderService {

  async createOrder(data: OrderCreationAttribute): Promise<Orders> {
    return await Orders.create({
      ...data,
      createdAt: new Date(),
      updatedAt: null,
    });
  }

  async getAllOrders(): Promise<Orders[]> {
    return await Orders.findAll({
      order: [["createdAt", "DESC"]],
    });
  }

  async getOrderById(id: number): Promise<Orders | null> {
    return await Orders.findByPk(id);
  }

  async updateOrder(id: number, data: UpdateOrderData): Promise<[number]> {
    const updated = await Orders.update(
      {
        ...data,
        updatedAt: new Date(),
      },
      {
        where: { id },
      }
    );
    return updated;
  }

  async deleteOrder(id: number): Promise<number> {
    return await Orders.destroy({
      where: { id },
    });
  }
}