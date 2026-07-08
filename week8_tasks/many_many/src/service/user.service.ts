import { User } from "../models/User.model.js";
import { Profile } from "../models/profile.model.js";
import { Products } from "../models/product.model.js";
import { Orders } from "../models/order.model.js";
import { OrderItems } from "../models/orderItems.model.js";

type CreateUserData = {
  name: string;
  email: string;
  phone: string;
};

type UpdateUserData = Partial<CreateUserData>;

export class UserService {
  async createUser(data: CreateUserData): Promise<User> {
    const user = await User.create(data);
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    const allUsers = await User.findAll({
      order: [["createdAt", "desc"]],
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

    return allUsers;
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
    const updatedUser = await User.findByPk(id);
    if (!updatedUser) {
      return null;
    }
    await updatedUser.update(data);
    return updatedUser;
  }

  async deleteUser(id: number): Promise<User | null> {
    const deletedUser = await User.findByPk(id);
    if (!deletedUser) {
      return null;
    }
    await deletedUser.destroy();
    return deletedUser;
  }
}

export default new UserService();
