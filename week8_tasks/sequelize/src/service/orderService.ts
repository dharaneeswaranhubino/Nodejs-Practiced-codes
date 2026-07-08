import { sequelize } from "../config/database.js";
import { Product } from "../models/productModel.js";
import { UserProduct } from "../models/userProductModel.js";

export class OrderService {

  // BUY PRODUCT
  async buyProduct(userId: number, productId: number, qty: number) {
    const transaction = await sequelize.transaction();

    try {
      if (qty <= 0) throw new Error("Invalid quantity");

      const product = await Product.findByPk(productId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!product) throw new Error("Product not found");

      if (product.quantity < qty) {
        throw new Error("Out of stock");
      }

      // reduce stock
      product.quantity -= qty;
      await product.save({ transaction });

      // check if already exists
      const existing = await UserProduct.findOne({
        where: { userId, productId },
        transaction,
      });

      if (existing) {
        existing.quantity += qty;
        await existing.save({ transaction });
      } else {
        await UserProduct.create(
          { userId, productId, quantity: qty },
          { transaction }
        );
      }

      await transaction.commit();
      return { message: "Product purchased successfully" };

    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  // CANCEL PRODUCT
  async cancelProduct(userId: number, productId: number, qty: number) {
    const transaction = await sequelize.transaction();

    try {
      if (qty <= 0) throw new Error("Invalid quantity");

      const product = await Product.findByPk(productId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!product) throw new Error("Product not found");

      const userProduct = await UserProduct.findOne({
        where: { userId, productId },
        transaction,
      });

      if (!userProduct) throw new Error("No purchase found");

      if (userProduct.quantity < qty) {
        throw new Error("Cancel quantity exceeds purchased quantity");
      }

      // increase stock
      product.quantity += qty;
      await product.save({ transaction });

      // reduce or delete
      userProduct.quantity -= qty;

      if (userProduct.quantity === 0) {
        await userProduct.destroy({ transaction });
      } else {
        await userProduct.save({ transaction });
      }

      await transaction.commit();
      return { message: "Product cancelled successfully" };

    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }
}