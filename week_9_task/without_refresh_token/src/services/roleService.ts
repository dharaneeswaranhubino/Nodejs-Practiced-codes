import { RoleRepository } from "../repositories/roleRepositorie.js";

const roleRepo = new RoleRepository();

export class RoleService {

  async createRole(roleName: string) {
    const existing = await roleRepo.findByName(roleName);

    if (existing) {
      throw new Error("Role already exists");
    }

    return await roleRepo.createRole(roleName);
  }

  async getAllRoles() {
    return await roleRepo.findAll();
  }
}