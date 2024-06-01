import { Prisma } from "../Prisma";
import { IUser } from ".";
import { DatabaseError } from "../../error";
import bcrypt from 'bcrypt';

export async function getUser(payload: IUser) {
    try {
        console.log(payload)
        const user = await Prisma.client.user.findFirst({
            where: {
                email: payload.email?payload.email:"",
                password: payload.password?payload.password:""
            }
        })
        return user
    } catch (error) {
        throw new DatabaseError(`Failed to get user from database. ${error}`)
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
        throw new DatabaseError(`Failed to get user from database. ${error}`)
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
        throw new DatabaseError(`Failed to get user from database. ${error}`)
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
            }
        })

        return user
    } catch (error) {
        throw new DatabaseError(`Failed to add user to database. ${error}`)
    }
}
