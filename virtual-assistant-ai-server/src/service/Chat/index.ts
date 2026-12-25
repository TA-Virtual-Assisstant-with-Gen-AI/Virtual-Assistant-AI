import { Prisma } from '../Prisma';
import axios from 'axios';
import { NotFoundError } from '../../error';

const chatUser = { select: { username: true } };

export async function requireOwnedSession(sessionId: number, userId: number) {
    const session = await Prisma.client.chatSession.findUnique({
        where: { id: sessionId, initiatedBy: userId },
        select: { id: true },
    });
    if (!session) throw new NotFoundError('Chat session');
}

export async function createChatSession(initiatedBy: number) {
    return Prisma.client.chatSession.create({
        data: {
            initiatedBy,
        },
    });
}

export async function getChatSessions(userId: number) {
    return Prisma.client.chatSession.findMany({
        where: { initiatedBy: userId },
        include: {
            User: chatUser,
            messages: { select: { createdAt: true } },
        },
    });
}

export async function getChatSessionById(sessionId: number, userId: number) {
    return Prisma.client.chatSession.findUnique({
        where: { id: sessionId, initiatedBy: userId },
        include: {
            messages: {
                include: {
                    User: chatUser,
                },
            },
            User: chatUser,
        },
    });
}

export async function addMessageToSession(sessionId: number, userId: number, content: string) {
    await requireOwnedSession(sessionId, userId);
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

export async function getChatHistory(sessionId: number, userId: number) {
    return Prisma.client.message.findMany({
        where: { sessionId, ChatSession: { initiatedBy: userId } },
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
    } catch {
        throw new Error('Failed to get response from LLM API');
    }
}
