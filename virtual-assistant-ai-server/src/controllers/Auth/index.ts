import { NextFunction, Request, Response } from "express";
import { login, logout, register } from "../../service/Auth";

export async function loginController(req: Request, res: Response, next: NextFunction) {
    try {
        const payload = req.body
        const data = await login(payload)
        res.send(data)
    } catch (error) {
        next(error)
    }
}

export async function registerController(req: Request, res: Response, next: NextFunction) {
    try {
        const payload = req.body
        const data = await register(payload)
        res.send(data)
    } catch (error) {
        next(error)
    }
}

export async function logoutController(_: Request, res: Response) {
    const data = await logout()
    res.send(data)
}
