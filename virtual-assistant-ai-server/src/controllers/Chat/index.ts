import { Request, Response } from 'express';
import { NotFoundError } from "../../error";
import { requireOwnedSession, createChatSession, addMessageToSession, getChatHistory, endChatSession, getChatSessions, getChatSessionById } from '../../service/Chat';

export const createSession = async (_req: Request, res: Response) => {
    try {
        const session = await createChatSession(res.locals.userId);
        res.status(201).json(session);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create session' });
    }
};

export const getSessions = async (_req: Request, res: Response) => {
    try {
        const sessions = await getChatSessions(res.locals.userId);
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get chat sessions' });
    }
};

export const getSessionById = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.params;
        const session = await getChatSessionById(Number(sessionId), res.locals.userId);
        if (!session) return res.status(404).json({ error: "Chat session not found" });
        res.status(200).json(session);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get chat session' });
    }
};

export const addMessage = async (req: Request, res: Response) => {
    try {
        const { sessionId, message } = req.body;
        const { userMessage, botMessage } = await addMessageToSession(Number(sessionId), res.locals.userId, message);
        res.status(200).json({ userMessage, botMessage });
    } catch (error) {
        if (error instanceof NotFoundError) return res.status(404).json({ error: error.message });
        res.status(500).json({ error: 'Failed to add message' });
    }
}

export const getHistory = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.params;
        const history = await getChatHistory(Number(sessionId), res.locals.userId);
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get chat history' });
    }
}

export const endSession = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.body;
        await requireOwnedSession(Number(sessionId), res.locals.userId);
        await endChatSession(Number(sessionId));
        res.status(200).send('Chat session ended successfully');
    } catch (error) {
        if (error instanceof NotFoundError) return res.status(404).json({ error: error.message });
        res.status(500).json({ error: 'Failed to end session' });
    }
}
