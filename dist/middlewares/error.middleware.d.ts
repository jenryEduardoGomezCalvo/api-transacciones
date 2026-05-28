import { Request, Response, NextFunction } from 'express';
interface AppError extends Error {
    statusCode?: number;
}
export declare const errorHandler: (err: AppError, _req: Request, res: Response, _next: NextFunction) => void;
export declare const notFoundHandler: (_req: Request, res: Response) => void;
export {};
//# sourceMappingURL=error.middleware.d.ts.map