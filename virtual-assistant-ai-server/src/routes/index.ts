import { Router } from "express";
import { index, ping } from "../service";
import { authRouter } from "./Auth";

export function defaultRouter(): Router {
  const route: Router = Router()

  route.get('/', index)
  route.get('/ping', ping)
  
  route.use('/auth', authRouter())

  return route
}
