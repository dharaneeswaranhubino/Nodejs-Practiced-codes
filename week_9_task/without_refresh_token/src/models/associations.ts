import { User } from "./userModel.js";
import { Role } from "./roleModel.js";
import { UserRole } from "./userRoleModel.js";

export const setupAssociations = () => {
  User.belongsToMany(Role, {
    through: UserRole,
    foreignKey: "userId",
    otherKey:"roleId",
  });

  Role.belongsToMany(User, {
    through: UserRole,
    foreignKey: "roleId",
    otherKey:"userId",
  });

    // 👇 Add these - required for your roleMiddleware include to work
  UserRole.belongsTo(Role, { foreignKey: "roleId" });
  UserRole.belongsTo(User, { foreignKey: "userId" });

  Role.hasMany(UserRole, { foreignKey: "roleId" });
  User.hasMany(UserRole, { foreignKey: "userId" });
};