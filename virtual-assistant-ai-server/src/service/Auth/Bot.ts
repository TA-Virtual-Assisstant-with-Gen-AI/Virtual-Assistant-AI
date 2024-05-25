import { PrismaClient } from "@prisma/client";
import { IUser } from ".";
import { DatabaseError } from "../../error";

const prisma = new PrismaClient()

export async function ensureBotUserExists() {
    try {
        const botUser = await prisma.user.findUnique({ where: { id: 0 } });
        if (!botUser) {
            await prisma.user.create({
                data: {
                    id: 0,
                    email: 'bot@chatgpt.com',
                    username: 'ChatGPT Bot',
                    password: 'bot'
                },
            });
            console.log('Bot user created');
        } else {
            console.log('Bot user already exists');
        }
    } catch (error) {
        throw new DatabaseError(`Failed to ensure bot user exists in database. ${error}`);
    }
}