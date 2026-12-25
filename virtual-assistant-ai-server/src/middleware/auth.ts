import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

const signingKey = process.env.SECRET_KEY;
if (!signingKey?.trim()) {
    throw new Error("SECRET_KEY is required");
}
export const SECRET_KEY: string = signingKey;

export function verifyUser(token: string) {
    const claims = jwt.verify(token, SECRET_KEY, { algorithms: ["HS256"] });
    if (typeof claims === "string" || typeof claims.userId !== "number" ||
        !Number.isSafeInteger(claims.userId) ||
        claims.userId <= 0 || !claims.exp) {
        throw new Error("Invalid token");
    }
    return { userId: claims.userId, expiresAt: claims.exp * 1000 };
}

export const auth = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");
        if (!token) {
            return res.status(401).json({ message: "Invalid token" });
        }
        res.locals.userId = verifyUser(token).userId;
    } catch {
        return res.status(401).json({ message: "Invalid or expired token, please login again" });
    }
    next();
};
