import type { Request, Response, NextFunction } from "express";
import { logger } from "../config/logger.js";

//This is the centralized error handler
//All Unhandled error come here

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    //Log error
    logger.error(`${req.method} ${req.url} - ${err.message}`);

    //Multer file size error
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            success: false,
            message: "File too large. Max size is 2MB",
        });
    }

    //Multer file type error
    if (err.message?.includes("Only jpeg")) {
        return res.status(400).json({
            success: false,
            message: err.message,
        })
    }

    //JWT error
    if (err.name === "JsonWebTokenError") {
        return res.status(400).json({
            success: false,
            message: "Invalid token"
        });
    }

    //Sequelize unique constraint error
    if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({
            success: false,
            message: "Already exists",
        });
    }

    //Default error
    return res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error",
    });
};

