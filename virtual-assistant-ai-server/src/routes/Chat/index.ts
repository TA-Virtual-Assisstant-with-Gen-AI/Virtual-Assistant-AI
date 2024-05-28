import { Router } from 'express';
import { createSession, addMessage, getHistory, endSession, getSessions, getSessionById } from '../../controllers/Chat';

export function chatRouter(): Router {
    const route = Router()

    route.post('/session', createSession);
    route.post('/message', addMessage);
    route.get('/history/:sessionId', getHistory);
    route.post('/end', endSession);
    route.get('/sessions', getSessions);
    route.get('/session/:sessionId', getSessionById);
    
    return route
}