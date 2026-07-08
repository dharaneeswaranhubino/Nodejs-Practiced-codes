import type { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/authService.js";
import type { AuthRequest } from "../middleware/authMiddelware.js";
import { authService } from "../container.js";

export class AuthController {
  async register(req: Request, res: Response,next: NextFunction) {
    try {
      // req.file is set by multer if a file was attached, otherwise undefined
      const user = await authService.register(req.body, req.file);
      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
      });
    } catch (err: any) {
      // res.status(400).json({
      //   success: false,
      //   message: err.message,
      // });
      next(err);
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.status(200).json({
        success: true,
        message: "Login successful",
        data: result,
      });
    } catch (err: any) {
      res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }

  async refresh(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;
      const token = await authService.refreshToken(refreshToken);
      res.status(200).json({
        success: true,
        data: token,
      });
    } catch (err: any) {
      res.status(401).json({
        success: false,
        message: err.message,
      });
    }
  }

  async logout(req: AuthRequest, res: Response) {
    try {
      await authService.logout(req.user!.id);
      res.status(200).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
}