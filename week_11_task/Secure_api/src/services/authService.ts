import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/userRepositorie.js";
import { RoleRepository } from "../repositories/roleRepositorie.js";
import { UserRoleRepository } from "../repositories/userRoleRepositorie.js";
import { UploadService } from "./uploadService.js";
// Import is only for TypeScript knowledge (type reference).
// Dependency Injection is about who creates the object.
import { env } from "../config/env.js";
// import { User } from "../models/userModel.js";
import { redisClient } from "../config/redis.js";

export class AuthService {

  constructor(
    private userRepo:UserRepository,
    private roleRepo: RoleRepository,
    private userRoleRepo: UserRoleRepository,
    private uploadService: UploadService
  ){}

  // Optional file: if user attaches a profile pic during registration, we save it
  async register(
    data: { name: string; email: string; password: string },
    file?: Express.Multer.File,
  ) {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await this.userRepo.createUser({
      ...data,
      password: hashedPassword,
    });

    // Assign default "user" role
    const role = await this.roleRepo.findByName("user");
    if (!role) {
      throw new Error("Default role not found");
    }
    await this.userRoleRepo.assignRole(user.id, role.id);

    // If a profile picture was uploaded during registration, save it
    if (file) {
      await this.uploadService.saveProfilePicture(file, user.id);
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      profilePicture: file ? `uploads/profile/${file.filename}` : null,
    };
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid password");
    }

    const accessToken = jwt.sign({ id: user.id }, env.JWT_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign({ id: user.id }, env.JWT_REFRESH_SECRET, {
      expiresIn: "7d",
    });

    user.refreshToken = refreshToken;
    await user.save();

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(oldRefreshToken: string) {
    if (!oldRefreshToken) {
      throw new Error("No refresh token");
    }

    let decoded;
    try {
      decoded = jwt.verify(oldRefreshToken, env.JWT_REFRESH_SECRET) as any;
    } catch (err) {
      throw new Error("Invalid refresh token");
    }

    const user = await this.userRepo.findByIdWithToken(decoded.id);
    // Add this temporary debug log
    // console.log("Token from request:", oldRefreshToken);
    // console.log("Token in DB:", user?.refreshToken);
    // console.log("Do they match?", user?.refreshToken === oldRefreshToken);
    if (!user || user.refreshToken !== oldRefreshToken) {
      throw new Error("Unauthorized");
    }

    const newAccessToken = jwt.sign({ id: user.id }, env.JWT_SECRET, {
      expiresIn: "15m",
    });

    return { accessToken: newAccessToken };
  }

  async logout(userId: number) {
    // const dbUser = await User.findByPk(userId);
    // if (dbUser) {
    //   dbUser.refreshToken = null;
    //   await dbUser.save();
    // }
    // via repository (DI correct)
    await this.userRepo.clearRefreshToken(userId);
    await redisClient.del(`user:${userId}`);
  }
}