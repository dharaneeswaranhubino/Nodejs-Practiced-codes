import { Permission } from "../models/permissionModel.js";
import { RolePermission } from "../models/rolePermissionModel.js";
import { Role } from "../models/roleModel.js";

export class PermissionRepository {

  // Get all permissions
  async findAll() {
    return await Permission.findAll();
  }

  // Find permission by name
  async findByName(name: string) {
    return await Permission.findOne({ where: { name } });
  }

  // Find permission by id
  async findById(id: number) {
    return await Permission.findByPk(id);
  }

  // Get all permissions for a role
  async findPermissionsByRoleId(roleId: number) {
    return await RolePermission.findAll({
      where: { roleId },
      include: [{ model: Permission, attributes: ["id", "name", "description"] }],
    });
  }

  // Assign permission to role
  async assignPermissionToRole(roleId: number, permissionId: number) {
    return await RolePermission.create({ roleId, permissionId });
  }

  // Remove permission from role
  async removePermissionFromRole(roleId: number, permissionId: number) {
    return await RolePermission.destroy({ where: { roleId, permissionId } });
  }
}