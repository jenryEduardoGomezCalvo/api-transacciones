import { Request, Response, NextFunction } from 'express';
export declare const createGroup: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getUserGroups: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getGroupById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateGroup: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteGroup: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addMember: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const removeMember: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=group.controller.d.ts.map