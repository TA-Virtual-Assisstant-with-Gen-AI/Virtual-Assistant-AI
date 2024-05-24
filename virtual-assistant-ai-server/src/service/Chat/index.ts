import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createChatSession() {
    return prisma.chatSession.create({ data: {} });
}

export async function addMessageToSession(sessionId: number, userId: number, content: string) {
    return prisma.message.create({
        data: {
            sessionId,
            userId,
            content,
        },
    });
}

export async function getChatHistory(sessionId: number) {
    return prisma.message.findMany({
        where: { sessionId },
        orderBy: { createdAt: 'asc' },
    });
}

export async function endChatSession(sessionId: number) {
    return prisma.chatSession.update({
        where: { id: sessionId },
        data: { ended: true },
    });
}
