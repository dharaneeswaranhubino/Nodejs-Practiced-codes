import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/userRepositorie.js";
import { RoleRepository } from "../repositories/roleRepositorie.js";
import { UserRoleRepository } from "../repositories/userRoleRepositorie.js";
import { UploadService } from "./uploadService.js";
import { env } from "../config/env.js";

const userRepo = new UserRepository();
const roleRepo = new RoleRepository();
const userRoleRepo = new UserRoleRepository();
const uploadService = new UploadService();

export class AuthService {
  //public normal user can register
  // Optional file: if user attaches a profile pic during registration, we save it
  async register(data: { name: string; email: string; password: string }, file?: Express.Multer.File,) {
    const existing = await userRepo.findByEmail(data.email);
    if (existing) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await userRepo.createUser({
      ...data,
      password: hashedPassword,
    });

    //assign default user role to new user
    const role = await roleRepo.findByName("user");

    if (!role) {
      throw new Error("Default role not found");
    }

    await userRoleRepo.assignRole(user.id, role.id); //.add
    // If a profile picture was uploaded during registration, save it
    if (file) {
      await uploadService.saveProfilePicture(file, user.id);
    }
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      profilePicture: file ? `uploads/profile/${file.filename}` : null,
    };
  }

  //public normal user can login
  async login(email: string, password: string) {
    const user = await userRepo.findByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new Error("Invalid password");
    }

    //Access Token (short life)
    const accessToken = jwt.sign({ id: user.id }, env.JWT_SECRET, {
      expiresIn: "15m",
    });

    // Refresh Token (long life)
    const refreshToken = jwt.sign({ id: user.id }, env.JWT_REFRESH_SECRET, {
      expiresIn: "7d",
    });

    // Save refresh token in DB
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

  //generate refresh token
  async refreshToken(oldRefreshToken: string) {
    if (!oldRefreshToken) {
      throw new Error("No refresh token");
    }

    let decoded;
    try {
      decoded = jwt.verify(oldRefreshToken, env.JWT_REFRESH_SECRET) as any; //jwt.verify(): this token original-a? valid-a? is not expire-a? check + then only decode
    } catch (err) {
      throw new Error("Invalid refresh token");
    }

    const user = await userRepo.findById(decoded.id);
    if (!user || user.refreshToken !== oldRefreshToken) {
      throw new Error("Unauthorized");
    }

    const newAccessToken = jwt.sign({ id: user.id }, env.JWT_SECRET, {
      expiresIn: "15m",
    });

    return { accessToken: newAccessToken };
  }

  // ADD LOGOUT HERE
  async logout(userId: number) {
    const user = await userRepo.findById(userId);
    if (user) {
      user.refreshToken = null;
      await user.save();
    }
  }
}
