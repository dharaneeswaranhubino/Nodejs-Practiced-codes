import { Orders, type OrderCreationAttribute } from "../models/order.model.js";
import { Products } from "../models/product.model.js";
import { OrderItems } from "../models/orderItems.model.js";
import { User } from "../models/User.model.js";
import { sequelize } from "../config/database.js";

type UpdateOrderData = Partial<OrderCreationAttribute>;

type OrderItemInput = {
  productId: number;
  quantity: number;
  price: number;
};

export class OrderService {

  async createOrder(data: OrderCreationAttribute): Promise<Orders> {
    return await Orders.create({
      ...data,
      createdAt: new Date(),
      updatedAt: null,
    });
  }

  //Create order WITH products in one shot
  async createOrderWithProducts(
    userId: number,
    status: string,
    items: OrderItemInput[]
  ): Promise<Orders> {
    const transaction = await sequelize.transaction();
    try {
      const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

      const order = await Orders.create(
        { userId, status, totalAmount },
        { transaction }
      );

      // addProducts magic — creates rows in order_items automatically
      for (const item of items) {
        await (order as any).addProducts(item.productId, {
          through: { quantity: item.quantity, price: item.price },
          transaction,
        });
      }

      await transaction.commit();
      return order;
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  async getAllOrders(): Promise<Orders[]> {
    return await Orders.findAll({
      order: [["createdAt", "DESC"]],
      include: [
        { model: User, as: "user" },
        {
          model: Products,
          as: "products",
          through: { attributes: ["quantity", "price"] }, // show orderItems fields
        },
      ],
    });
  }

  async getOrderById(id: number): Promise<Orders | null> {
    return await Orders.findByPk(id, {
      include: [
        { model: User, as: "user" },
        {
          model: Products,
          as: "products",
          through: { attributes: ["quantity", "price"] },
        },
      ],
    });
  }

  async updateOrder(id: number, data: UpdateOrderData): Promise<[number]> {
    return await Orders.update(
      { ...data, updatedAt: new Date() },
      { where: { id } }
    );
  }

  // Add more products to existing order
  async addProductsToOrder(
    orderId: number,
    items: OrderItemInput[]
  ): Promise<Orders | null> {
    const order = await Orders.findByPk(orderId);
    if (!order) return null;

    for (const item of items) {
      await (order as any).addProducts(item.productId, {
        through: { quantity: item.quantity, price: item.price },
      });
    }
    return order;
  }

  //Remove products from order
  async removeProductsFromOrder(
    orderId: number,
    productIds: number[]
  ): Promise<Orders | null> {
    const order = await Orders.findByPk(orderId);
    if (!order) return null;

    await (order as any).removeProducts(productIds);
    return order;
  }

  //Replace all products in order
  async setProductsInOrder(
    orderId: number,
    items: OrderItemInput[]
  ): Promise<Orders | null> {
    const order = await Orders.findByPk(orderId);
    if (!order) return null;

    // setProducts replaces everything
    const productIds = items.map(i => i.productId);
    await (order as any).setProducts(productIds, {
      through: items.reduce((acc, i) => {
        acc[i.productId] = { quantity: i.quantity, price: i.price };
        return acc;
      }, {} as any),
    });

    return order;
  }

  async deleteOrder(id: number): Promise<number> {
    return await Orders.destroy({ where: { id } });
  }
}