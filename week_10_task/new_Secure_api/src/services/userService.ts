import bcrypt from "bcrypt";
import { UserRepository } from "../repositories/userRepositorie.js";
import { RoleRepository } from "../repositories/roleRepositorie.js";
import { UserRoleRepository } from "../repositories/userRoleRepositorie.js";

const userRepo = new UserRepository();
const roleRepo = new RoleRepository();
const userRoleRepo = new UserRoleRepository();

export class UserService {

  //Admin can create both staff and admin
  async createUser(data: {
    name: string;
    email: string;
    password: string;
  }) {
    const existing = await userRepo.findByEmail(data.email);

    if (existing) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    return await userRepo.createUser({
      ...data,
      password: hashedPassword,
    });
  }

  // then Assign role
  async assignRole(userId: number, roleName: string) {
    const user = await userRepo.findById(userId);
    if (!user) throw new Error("User not found");

    const role = await roleRepo.findByName(roleName);
    if (!role) throw new Error("Role not found");

    return await userRoleRepo.assignRole(user.id, role.id);
  }

  async getAllUsers() {
    return await userRepo.findAll();
  }

  async deleteUser(targetUserId: number) {
    const user = await userRepo.findById(targetUserId);
    if (!user) throw new Error("User not found");
    await userRepo.deleteById(targetUserId);
  }

}