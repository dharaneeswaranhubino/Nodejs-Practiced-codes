import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app.error.js";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
    console.log(err);
    if(err instanceof AppError){
        const errorData = res.status(err.statusCode).json({message:err.message});
        return errorData;
    }

    //For Unknown errors
    res.status(500).json({
        message:err.message || "internal server error",
    })
    
};
