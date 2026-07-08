import { json } from "sequelize";
import { redisClient } from "../config/redis.js";
import { User } from "../models/userModel.js";

export class UserRepository {
  async createUser(data: { name: string; email: string; password: string }) {
    return await User.create(data);
  }

  async findByEmail(email: string) {
    return await User.findOne({
      where: { email },
      // Query optimization: only fetch what's needed
      attributes: ["id", "name", "email", "password", "refreshToken"],
    });
  }

  async findById(id: number) {
    const cacheKey = `user:${id}`;

    // Check Redis cache first
    const cached = await redisClient.get(cacheKey);
    if (cached) {
      console.log(`[CACHE HIT] user:${id} → Redis from returned`);
      return JSON.parse(cached);
    }

    // Query optimization: exclude password & refreshToken from general lookups
    // console.log(`[DB HIT] user:${id} → Fetching from Database`);
    const user = await User.findByPk(id, {
      attributes: ["id", "name", "email"],
    });

    if (user) {
      // Cache for 5 minutes (300 seconds)
      await redisClient.setEx(cacheKey, 300, JSON.stringify(user));
    }

    return user;
  }

  async clearRefreshToken(userId: number) {
    const user = await User.findByPk(userId);

    if (user) {
      user.refreshToken = null;
      await user.save();
    }

    return user;
  }

  async findAll() {
    return await User.findAll({
      attributes: ["id", "name", "email"],
    });
  }

  // Use this only for refresh token validation (no cache, full data)
  async findByIdWithToken(id: number) {
    return await User.findByPk(id, {
      attributes: ["id", "name", "email", "refreshToken"], // include refreshToken
    });
  }

  async deleteById(id: number) {
    // Invalidate cache on delete
    await redisClient.del(`user:${id}`);
    return await User.destroy({ where: { id } });
  }
}
