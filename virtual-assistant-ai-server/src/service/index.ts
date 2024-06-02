import { Request, Response } from 'express';

export function index(_req: Request, res: Response) {
  res.status(200).send('Welcome Node Server')
}

export function ping(_req: Request, res: Response) {
  res.status(200).send({ ping: 'pong' })
}
