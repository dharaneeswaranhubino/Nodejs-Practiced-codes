export declare class AppError extends Error {
    statusCode: number;
    errors?: {
        field?: string;
        message: string;
    }[];
    timestamp: Date;
    constructor(message: string, statusCode?: number, errors?: {
        field?: string;
        message: string;
    }[]);
}
export declare const isAppError: (error: any) => error is AppError;
//# sourceMappingURL=appError.d.ts.map