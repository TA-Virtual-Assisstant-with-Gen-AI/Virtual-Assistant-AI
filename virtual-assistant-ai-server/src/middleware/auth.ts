import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload, Secret } from "jsonwebtoken";
import dotenv from 'dotenv'

dotenv.config()

export const SECRET_KEY: Secret = process.env.SECRET_KEY || 'secret-key';

export interface CustomRequest extends Request {
    token: string | JwtPayload
    id: number
}

export const auth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
     
        if (!token) {
            return res.status(401).json({ message: 'Invalid token' });
        }
     
        const decoded = jwt.verify(token, SECRET_KEY);
        (req as CustomRequest).token = decoded;
        (req as CustomRequest).id = (decoded as JwtPayload).userId;
     
        next();
    } catch (err) {
        res.status(401).send({ message: 'Invalid or expired token, please login again' });
    }
}
