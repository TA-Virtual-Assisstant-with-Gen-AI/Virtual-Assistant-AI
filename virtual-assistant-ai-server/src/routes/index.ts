import { Router } from "express";
import { index, ping } from "../service";
import { authRouter } from "./Auth";
import { chatRouter } from './Chat';
import { auth } from "../middleware/auth";

export function defaultRouter(): Router {
  const route: Router = Router()

  route.get('/', index)
  route.get('/ping', ping)
  
  route.use('/auth', authRouter())
  route.use('/chat', auth, chatRouter());

  return route
}
