import { Request, Response } from 'express';
import { createChatSession, addMessageToSession, getChatHistory, endChatSession, getChatSessions, getChatSessionById } from '../../service/Chat';

export const createSession = async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        const session = await createChatSession(userId);
        res.status(201).json(session);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create session' });
    }
};

export const getSessions = async (req: Request, res: Response) => {
    try {
        const sessions = await getChatSessions();
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get chat sessions' });
    }
};

export const getSessionById = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.params;
        const session = await getChatSessionById(Number(sessionId));
        res.status(200).json(session);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get chat session' });
    }
};

export const addMessage = async (req: Request, res: Response) => {
    try {
        console.log("masuk add message berhasil")
        // console.log(req.body)
        const { sessionId, userId, message } = req.body;
        console.log("masuk add message berhasil part 2")
        const { userMessage, botMessage } = await addMessageToSession(sessionId, userId, message);
        console.log("masuk add message berhasil part 3")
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
