import { NextFunction, Request, Response } from "express";
import { User } from "../modules/users/users.model";

type AuthRequest = Request & { email?: string };

const isAdmin = async (email?: string) =>
    Boolean(email && (await User.exists({ email, role: "admin" })));

// Use both after authGuard. The role is read from the database.
export const adminGuard = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        if (await isAdmin(req.email)) return next();
        res.status(403).json({ message: "Admin access required" });
    } catch (error) {
        next(error);
    }
};

export const selfOrAdminGuard = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        if (req.email && req.email === req.params.email) return next();
        if (await isAdmin(req.email)) return next();
        res.status(403).json({ message: "Access denied" });
    } catch (error) {
        next(error);
    }
};
