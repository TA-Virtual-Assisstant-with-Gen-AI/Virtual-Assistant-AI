import { Prisma } from '../Prisma';
import axios from 'axios';

// let pendingSessions: { [key: number]: { initiatedBy: number; createdAt: Date } } = {};

export async function createChatSession(initiatedBy: number) {
    return Prisma.client.chatSession.create({
        data: {
            initiatedBy,
        },
    });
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
    const userMessage = await Prisma.client.message.create({
        data: {
            sessionId,
            userId,
            content,
        },
    });

    // If it's the first message in the session, set the session title
    const messagesCount = await Prisma.client.message.count({
        where: { sessionId },
    });

    if (messagesCount === 1) {
        const title = content.length > 50 ? content.substring(0, 50) + '...' : content;
        await Prisma.client.chatSession.update({
            where: { id: sessionId },
            data: { title },
        });
    }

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
