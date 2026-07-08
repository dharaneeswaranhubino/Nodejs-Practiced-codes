import type { Response, NextFunction } from "express";
import type { AuthRequest } from "./authMiddelware.js";
import { UserRole } from "../models/userRoleModel.js";
import { Role } from "../models/roleModel.js";

export const roleMiddleware = (allowedRoles: string[]) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const userRoles = await UserRole.findAll({
        where: { userId },
        include: [
          {
            model: Role,
            attributes: ["roleName"],
          },
        ],
      });

      const roles = userRoles.map((ur: any) => ur.Role.roleName); //it give the user role list like [user, admin] from table

      const hasAccess = roles.some((role: string) =>
        allowedRoles.includes(role),
      ); // it check any one role in the table is matched to the our props(role)

      if (!hasAccess) {
        return res.status(403).json({ message: "Forbidden" }); //Forbidden = You are NOT allowed => like person logedin but not allowed this place or page
      }

      next();
    } catch (error) {
      console.error("roleMiddleware error:", error);
      return res.status(500).json({ message: "Server error" });
    }
  };
};
