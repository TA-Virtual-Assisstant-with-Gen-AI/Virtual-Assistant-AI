import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import { defaultRouter } from './routes';
import { errorHandling } from './middleware/error';
import cors from 'cors';
import https from 'http';
import { Server } from 'socket.io';
import configureSocket from './utils/socket';
import { ensureBotUserExists } from './service/Auth/Bot';
import { Prisma } from "./service/Prisma";

dotenv.config();
(async() => {
  const app: Express = express();
  const port = process.env.PORT || 3000;
  const server = https.createServer(app);
  const io = new Server(server, {
    cors: {
        origin: '*',
    },
  });

  app.use(
    cors({
        origin: '*',
        // Allow follow-up middleware to override this CORS for options
        preflightContinue: false,
    }),
  );
  app.use(express.json())
  app.use('/', defaultRouter())

  // error handling
  app.use(errorHandling)

  // Init services
  await Prisma.build()
  console.log('Database connected')

  // Configure Socket.IO 
  configureSocket(io);


  // Ensure bot user exists
  ensureBotUserExists().catch((error) => {
    console.error('Error ensuring bot user exists:', error);
  });

  server.listen(port, () => {
    console.log(`[server]: Server is running at https://localhost:${port}`);
  });
})()