import type { Request, Response, NextFunction } from "express";
export interface ErrorResponse {
    status: "error" | "success";
    statusCode: number;
    message: string;
    errors?: {
        field?: string;
        message: string;
    }[];
    timestamp: string;
    path?: string;
}
export declare const globalErrorHandler: (err: any, req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const notFoundHandler: (req: Request, res: Response) => void;
//# sourceMappingURL=auth.middleware.d.ts.map