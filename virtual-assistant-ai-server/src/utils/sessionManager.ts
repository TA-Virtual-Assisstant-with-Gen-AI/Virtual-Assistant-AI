import { Server } from 'socket.io';
import { endChatSession, activateChatSession } from '../service/Chat';

interface SessionUsers {
    [key: string]: Set<string>;
}

interface IdleTimeouts {
    [key: string]: NodeJS.Timeout;
}

const sessionUsers: SessionUsers = {};
const idleTimeouts: IdleTimeouts = {};

const reportUpdateError = () => console.error('Failed to update chat status');

const joinSession = (sessionId: string, socketId: string) => {
    if (!sessionUsers[sessionId]) {
        sessionUsers[sessionId] = new Set();
    }
    sessionUsers[sessionId].add(socketId);

    // Clear any existing idle timeout for this session
    if (idleTimeouts[sessionId]) {
        clearTimeout(idleTimeouts[sessionId]);
        delete idleTimeouts[sessionId];
    }

    // Activate session if it's not active
    activateChatSession(Number(sessionId)).catch(reportUpdateError);
};

const leaveSession = (sessionId: string, socketId: string, io: Server) => {
    if (sessionUsers[sessionId]) {
        sessionUsers[sessionId].delete(socketId);
        if (sessionUsers[sessionId].size === 0) {
            delete sessionUsers[sessionId];
            endChatSession(Number(sessionId)).catch(reportUpdateError);
            io.to(sessionId).emit('sessionEnded');
        }
    }
};

const disconnect = (socketId: string, io: Server) => {
    for (const sessionId in sessionUsers) {
        if (sessionUsers[sessionId].has(socketId)) {
            sessionUsers[sessionId].delete(socketId);
            if (sessionUsers[sessionId].size === 0) {
                delete sessionUsers[sessionId];
                endChatSession(Number(sessionId)).catch(reportUpdateError);
                io.to(sessionId).emit('sessionEnded');
            }
        }
    }
};

const checkIdleUsers = (io: Server) => {
    for (const sessionId in sessionUsers) {
        if (sessionUsers[sessionId].size > 0) {
            if (!idleTimeouts[sessionId]) {
                idleTimeouts[sessionId] = setTimeout(() => {
                    endChatSession(Number(sessionId)).catch(reportUpdateError);
                    io.to(sessionId).emit('sessionEnded');
                    delete sessionUsers[sessionId];
                    delete idleTimeouts[sessionId];
                }, 30 * 60 * 1000); // 30 minutes idle timeout
            }
        }
    }
};

export const manageSessionUsers = {
    joinSession,
    leaveSession,
    disconnect,
};

export { checkIdleUsers };
