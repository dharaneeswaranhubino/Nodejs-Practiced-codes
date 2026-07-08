import { User } from "../models/userModel.js";

export class UserRepository {
  async createUser(data: { name: string; email: string; password: string }) {
    return await User.create(data);
  }

  async findByEmail(email: string) {
    return await User.findOne({ where: { email } });
  }

  async findById(id: number) {
    return await User.findByPk(id);
  }

  async findAll() {
    return await User.findAll({
      attributes: ["id", "name", "email"],
    });
  }

  async deleteById(id: number) {
    return await User.destroy({ where: { id } });
  }
}
