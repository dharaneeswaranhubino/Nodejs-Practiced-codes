import { UserRole } from "../models/userRoleModel.js";

export class UserRoleRepository {

  async assignRole(userId: number, roleId: number) {
    return await UserRole.create({
      userId,
      roleId,
    });
  }

  async removeRole(userId: number, roleId: number) {
    return await UserRole.destroy({
      where: { userId, roleId },
    });
  }

  async findUserRoles(userId: number) {
    return await UserRole.findAll({
      where: { userId },
    });
  }
}