import jwt from 'jsonwebtoken'
import { SECRET_KEY } from "../../middleware/auth";
import { createUser, getUser, getUserByEmail, getUserByUsername } from "./User";
import { BadRequestError, CustomError, DatabaseError, UnauthorizedError } from '../../error';


export interface IUser {
    email: string,
    username: string,
    password: string,
}

export async function register(payload: IUser) {
    try {
        const userByEmail = await getUserByEmail(payload.email)
        if(userByEmail) {
            throw new BadRequestError('Email is already used')
        }

        const userByUsername = await getUserByUsername(payload.username)
        if(userByUsername) {
            throw new BadRequestError('Username is already used')
        }

        const user = await createUser(payload)
        return user
    } catch (error) {
        if (error instanceof CustomError) {
            throw error
        } else {
            throw new DatabaseError(`Failed to register user. ${error}`)
        }
    }
}

export async function login(payload: IUser) {
    const user = await getUser(payload)
    if (!user) {
        throw new UnauthorizedError()
    }
    const token = jwt.sign({ userId: user.id, email: user.email, username: user.username}, SECRET_KEY, {
        expiresIn: '1h',
    });
    return { user: { id: user.id, email: user.email, username: user.username}, message: 'Successfully Login', token: token }
}

export async function logout() {
    return { message: 'Logged out successfully' };
}
