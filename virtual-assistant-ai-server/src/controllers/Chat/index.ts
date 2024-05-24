import { Request, Response } from 'express';
import { createChatSession, addMessageToSession, getChatHistory, endChatSession } from '../../service/Chat';

export const createSession = async (req: Request, res: Response) => {
    try {
        const session = await createChatSession();
        res.status(201).json(session);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create session' });
    }
}

export const addMessage = async (req: Request, res: Response) => {
    try {
        const { sessionId, userId, message } = req.body;
        const { userMessage, botMessage } = await addMessageToSession(sessionId, userId, message);
        res.status(200).json({ userMessage, botMessage });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add message' });
    }
}

export const getHistory = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.params;
        const history = await getChatHistory(Number(sessionId));
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get chat history' });
    }
}

export const endSession = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.body;
        await endChatSession(sessionId);
        res.status(200).send('Chat session ended successfully');
    } catch (error) {
        res.status(500).json({ error: 'Failed to end session' });
    }
}
