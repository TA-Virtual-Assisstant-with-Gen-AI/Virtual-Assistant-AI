import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import { defaultRouter } from './routes';
// import { v1Router } from './routes/v1';
import { auth } from './middleware/auth';
import { errorHandling } from './middleware/error';
// import { requestLogger } from './middleware/logger';
import cors from 'cors';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(
  cors({
      origin: '*',
      // Allow follow-up middleware to override this CORS for options
      preflightContinue: false,
  }),
);
// app.use(requestLogger)

app.use(express.json())
app.use('/', defaultRouter())
// app.use('/v1', auth, v1Router())

// error handling
app.use(errorHandling)

// app.get("/", (req: Request, res: Response) => {
//   res.send("Our Server");
// });

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});