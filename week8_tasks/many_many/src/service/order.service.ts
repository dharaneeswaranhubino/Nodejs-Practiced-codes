import { Orders, type OrderCreationAttribute } from "../models/order.model.js";

type UpdateOrderData = Partial<OrderCreationAttribute>;

export class OrderService {
  async createOrder(data: OrderCreationAttribute): Promise<Orders> {
    const order = await Orders.create(data);
    return order;
  }

  async getAllOrders(): Promise<Orders[]> {
    const orders = await Orders.findAll({
      order: [["createdAt", "DESC"]],
    });

    return orders;
  }

  async getOrderById(id: number): Promise<Orders | null> {
    const order = await Orders.findByPk(id);
    return order;
  }

  async updateOrder(id: number, data: UpdateOrderData): Promise<[number]> {
    const updated = await Orders.update(data, {
      where: { id },
    });

    return updated;
  }

  async deleteOrder(id: number): Promise<number> {
    const deleted = await Orders.destroy({
      where: { id },
    });

    return deleted;
  }
}
