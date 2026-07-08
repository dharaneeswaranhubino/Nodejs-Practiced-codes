export class AppError extends Error {
    constructor(message, statusCode = 500, errors) {
        super(message);
        this.statusCode = statusCode;
        if (errors)
            this.errors = errors;
        this.timestamp = new Date();
        // Ensure proper prototype chain
        Object.setPrototypeOf(this, AppError.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}
// Helper to check if error is AppError
export const isAppError = (error) => {
    return error instanceof AppError;
};
//# sourceMappingURL=appError.js.map