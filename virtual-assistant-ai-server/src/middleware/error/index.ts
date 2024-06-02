import { NextFunction, Request, Response } from "express";
import { NotFoundError, BadRequestError, UnauthorizedError, ValidationError, DatabaseError, ServiceUnavailableError } from "../../error";

export const errorHandling = async (err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err)
    switch (true) {
        case err instanceof NotFoundError:
          res.status(404).json({ error: err.message });
          break;
        case err instanceof BadRequestError:
          res.status(400).json({ error: err.message });
          break;
        case err instanceof UnauthorizedError:
          res.status(401).json({ error: err.message });
          break;
        case err instanceof ValidationError:
          res.status(422).json({ error: err.message, errors: (err as ValidationError).errors });
          break;
        case err instanceof DatabaseError:
          res.status(500).json({ error: err.message });
          break;
        case err instanceof ServiceUnavailableError:
          res.status(503).json({ error: err.message });
          break;
        default:
          res.status(500).json({ error: `Something went wrong. ${err}` });
      }
}
