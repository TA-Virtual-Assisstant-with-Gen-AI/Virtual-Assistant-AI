import { Prisma } from '../Prisma';
import axios from 'axios';

let pendingSessions: { [key: number]: { initiatedBy: number; createdAt: Date } } = {};

export async function createChatSession(initiatedBy: number) {
    const sessionId = Date.now(); // Using timestamp as a temporary session ID
    pendingSessions[sessionId] = { initiatedBy, createdAt: new Date() };
    return { sessionId };
}

async function saveChatSession(sessionId: number, title: string) {
    const session = pendingSessions[sessionId];
    if (session) {
        const savedSession = await Prisma.client.chatSession.create({
            data: {
                initiatedBy: session.initiatedBy,
                createdAt: session.createdAt,
                title,
            },
        });
        delete pendingSessions[sessionId];
        return savedSession;
    }
    throw new Error('Session not found');
}

export async function getChatSessions() {
    return Prisma.client.chatSession.findMany({
        include: {
            User: true,
            messages: true,
        },
    });
}

export async function getChatSessionById(sessionId: number) {
    return Prisma.client.chatSession.findUnique({
        where: { id: sessionId },
        include: {
            messages: {
                include: {
                    User: true,
                },
            },
            User: true,
        },
    });
}

export async function addMessageToSession(sessionId: number, userId: number, content: string) {
    let chatSession;

    if (pendingSessions[sessionId]) {
        const title = content.length > 50 ? content.substring(0, 50) + '...' : content;
        chatSession = await saveChatSession(sessionId, title);
        sessionId = chatSession.id;
    } else {
        chatSession = await Prisma.client.chatSession.findUnique({
            where: { id: sessionId },
        });
    }

    if (!chatSession) {
        throw new Error('Session not found');
    }

    const userMessage = await Prisma.client.message.create({
        data: {
            sessionId,
            userId,
            content,
        },
    });

    const llmResponse = await callLLMAPI(content);

    const botMessage = await Prisma.client.message.create({
        data: {
            sessionId,
            userId: 0, // userId 0 == message from bot
            content: llmResponse,
        },
    });

    return { userMessage, botMessage };
}

export async function getChatHistory(sessionId: number) {
    return Prisma.client.message.findMany({
        where: { sessionId },
        orderBy: { createdAt: 'asc' },
    });
}

export async function endChatSession(sessionId: number) {
    return Prisma.client.chatSession.update({
        where: { id: sessionId },
        data: { ended: true },
    });
}

export async function activateChatSession(sessionId: number) {
    return Prisma.client.chatSession.update({
        where: { id: sessionId },
        data: { ended: false },
    });
}

async function callLLMAPI(prompt: string): Promise<string> {
    const apiKey = process.env.LLM_API;
    if (!apiKey) {
        throw new Error('LLM_API key is not set in environment variables');
    }

    try {
        const response = await axios.post(apiKey, { input_str: prompt });
        return response.data.Answer;
    } catch (error) {
        console.error('Error calling LLM API:', error);
        throw new Error('Failed to get response from LLM API');
    }
}
