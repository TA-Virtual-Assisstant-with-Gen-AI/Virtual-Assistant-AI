import { Router } from "express";
import { auth } from "../../middleware/auth";
import { loginController, logoutController, registerController } from "../../controllers/Auth";

export function authRouter(): Router {
    const route = Router()

    route.post('/register', registerController);
    route.post('/login', loginController);
    route.post('/logout', auth, logoutController);

    return route
}
