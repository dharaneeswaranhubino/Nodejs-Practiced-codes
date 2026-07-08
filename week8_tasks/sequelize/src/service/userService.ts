import { User } from "../models/userModel.js";
import { Product } from "../models/productModel.js";

export class UserService {
  
  // Create User
  async createUser(data: { name: string; email: string }) {
    return await User.create(data);
  }

  // Get All Users
  async getAllUsers() {
    return await User.findAll();
  }

  // Get User with Products
  async getUserWithProducts(userId: number) {
    const user = await User.findByPk(userId, {
      include: [
        {
          model: Product,
          attributes: ["id", "name", "price"],
          through: {
            attributes: ["quantity"],
          },
        },
      ],
    });

    if (!user) throw new Error("User not found");

    return user;
  }
}