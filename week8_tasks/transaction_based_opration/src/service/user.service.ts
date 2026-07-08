import { User } from "../models/User.model.js";
import { Profile } from "../models/profile.model.js";
import { Products } from "../models/product.model.js";
import { Orders } from "../models/order.model.js";
import { OrderItems } from "../models/orderItems.model.js";
import { Op } from "sequelize";
import { sequelize } from "../config/database.js";

type CreateUserData = {
  name: string;
  email: string;
  phone: string;
};

type UpdateUserData = Partial<CreateUserData>;

export class UserService {
  async createUser(data: CreateUserData): Promise<User> {
    const transaction = await sequelize.transaction();

    try {
      const user = await User.create(data, { transaction :transaction});
      await transaction.commit();
      return user;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getAllUsers(page: number, limit: number, search?: string) {
    const offset = (page - 1) * limit;

    const whereCondition = search
      ? {
        name: {
          [Op.like]: `%${search}%`,
        },
      }
      : {};

    const { count, rows } = await User.findAndCountAll({
      where: whereCondition,
      limit,
      offset,
      distinct: true, // IMPORTANT when using include
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: Profile,
          as: "profile",
        },
        {
          model: Orders,
          as: "orders",
          include: [
            {
              model: OrderItems,
              as: "orderItems",
              include: [
                {
                  model: Products,
                  as: "product",
                },
              ],
            },
          ],
        },
        {
          model: Products,
          as: "products",
        },
      ],
    });

    return {
      totalUsers: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      users: rows,
    };
  }

  async getUserById(id: number): Promise<User | null> {
    const getUserById = await User.findByPk(id);
    return getUserById;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const getUserByEmail = await User.findOne({ where: { email } });
    return getUserByEmail;
  }

  async updateUser(id: number, data: UpdateUserData): Promise<User | null> {
    const transaction = await sequelize.transaction();

    try {
      const updatedUser = await User.findByPk(id, { transaction });

      if (!updatedUser) {
        await transaction.rollback();
        return null;
      }

      await updatedUser.update(
        {
          ...data,
          updatedAt: new Date(),
        },
        { transaction }
      );

      await transaction.commit();

      return updatedUser;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async deleteUser(id: number): Promise<User | null> {
    const transaction = await sequelize.transaction();

    try {
      const deletedUser = await User.findByPk(id, { transaction });

      if (!deletedUser) {
        await transaction.rollback();
        return null;
      }

      await deletedUser.destroy({ transaction });

      await transaction.commit();

      return deletedUser;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

export default new UserService();
