import { DatabaseError } from "../../error";
import { Prisma } from "../Prisma";

export async function ensureBotUserExists() {
    try {
        const botUser = await Prisma.client.user.findUnique({ where: { id: 0 } });
        if (!botUser) {
            await Prisma.client.user.create({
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