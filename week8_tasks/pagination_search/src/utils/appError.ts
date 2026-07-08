export class AppError extends Error {
  public statusCode: number;
  public errors?: { field?: string; message: string }[];
  public timestamp: Date;

  constructor(
    message: string,
    statusCode: number = 500,
    errors?: { field?: string; message: string }[],
  ) {
    super(message);
    this.statusCode = statusCode;
    if (errors) this.errors = errors;
    this.timestamp = new Date();

    // Ensure proper prototype chain
    Object.setPrototypeOf(this,AppError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

// Helper to check if error is AppError
export const isAppError = (error:any): error is AppError=>{
    return error instanceof AppError;
}