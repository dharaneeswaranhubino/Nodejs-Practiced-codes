import { Response } from "express";

class ResponsiveService {
  static success(res: Response, data: any, message = "success") {
    return res.status(200).json({
      success: true,
      message,
      data,
    });
  }

  static error(res: Response, message: string, status = 500) {
    return res.status(status).json({
      success: false,
      message,
    });
  }
}

export default ResponsiveService;