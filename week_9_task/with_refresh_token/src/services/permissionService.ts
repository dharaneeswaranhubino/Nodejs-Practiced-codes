import { PermissionRepository } from "../repositories/permissionRepository.js";
import { RoleRepository } from "../repositories/roleRepositorie.js";

const permissionRepo = new PermissionRepository();
const roleRepo = new RoleRepository();

export class PermissionService {

  // Get all permissions
  async getAllPermissions() {
    return await permissionRepo.findAll();
  }

  // Get all permissions for a specific role
  async getRolePermissions(roleId: number) {
    const role = await roleRepo.findById(roleId);
    if (!role) throw new Error("Role not found");

    return await permissionRepo.findPermissionsByRoleId(roleId);
  }

  // Assign permission to role
  async assignPermissionToRole(roleId: number, permissionName: string) {
    // Check role exists
    const role = await roleRepo.findById(roleId);
    if (!role) throw new Error("Role not found");

    // Check permission exists
    const permission = await permissionRepo.findByName(permissionName);
    if (!permission) throw new Error("Permission not found");

    // Check already assigned
    const existing = await permissionRepo.findPermissionsByRoleId(roleId);
    const alreadyAssigned = existing.some(
      (rp: any) => rp.Permission?.name === permissionName
    );
    if (alreadyAssigned) throw new Error("Permission already assigned to this role");

    return await permissionRepo.assignPermissionToRole(role.id, permission.id);
  }

  // Remove permission from role
  async removePermissionFromRole(roleId: number, permissionName: string) {
    // Check role exists
    const role = await roleRepo.findById(roleId);
    if (!role) throw new Error("Role not found");

    // Check permission exists
    const permission = await permissionRepo.findByName(permissionName);
    if (!permission) throw new Error("Permission not found");

    return await permissionRepo.removePermissionFromRole(role.id, permission.id);
  }
}