import { Prisma } from "../Prisma";
import { IUser } from ".";
import { DatabaseError, UnauthorizedError } from "../../error";
import bcrypt from 'bcrypt';

export async function getUser(payload: IUser) {
    try {
        const user = await Prisma.client.user.findFirst({
            where: {
                email: payload.email?payload.email:""
            }
        })

        if (!user || user.id === 0) {
            throw new UnauthorizedError()
        }
        
        if (!(await bcrypt.compare(payload.password, user.password))) {
            throw new UnauthorizedError()
        }

        return user
    } catch (error) {
        if (error instanceof UnauthorizedError) throw error
        throw new DatabaseError("Failed to get user from database.")
    }
}

export async function getUserByUsername(username: string) {
    try {
        const user = await Prisma.client.user.findFirst({
            where: {
                username: username?username:""
            }
        })

        return user
    } catch (error) {
        throw new DatabaseError("Failed to get user from database.")
    }
}

export async function getUserByEmail(email: string) {
    try {
        const user = await Prisma.client.user.findFirst({
            where: {
                email: email?email:""
            }
        })

        return user
    } catch (error) {
        throw new DatabaseError("Failed to get user from database.")
    }
}

export async function createUser(payload: IUser) {
    const hashedPassword = await bcrypt.hash(payload.password, 10)
    try {
        const user = await Prisma.client.user.create({
            data: {
                email: payload.email?payload.email:"",
                username: payload.username?payload.username:"",
                password: hashedPassword
            },
            select: { id: true, username: true, email: true }
        })

        return user
    } catch (error) {
        throw new DatabaseError("Failed to add user to database.")
    }
}
