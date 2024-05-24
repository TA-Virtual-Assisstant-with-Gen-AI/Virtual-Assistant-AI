import { PrismaClient } from "@prisma/client";
import { IUser } from ".";
import { DatabaseError } from "../../error";


const prisma = new PrismaClient()

export async function getUser(payload: IUser) {
    try {
        console.log(payload)
        const user = await prisma.user.findFirst({
            where: {
                email: payload.email?payload.email:"",
                username: payload.username?payload.username:"",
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
        const user = await prisma.user.findFirst({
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
        const user = await prisma.user.findFirst({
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
    try {
        const user = await prisma.user.create({
            data: {
                email: payload.email?payload.email:"",
                username: payload.username?payload.username:"",
                password: payload.password?payload.password:""
            }
        })

        return user
    } catch (error) {
        throw new DatabaseError(`Failed to add user to database. ${error}`)
    }
}
