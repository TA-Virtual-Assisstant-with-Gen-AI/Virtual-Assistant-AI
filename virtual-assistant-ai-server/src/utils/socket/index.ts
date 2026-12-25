import { Server } from 'socket.io';
import { verifyUser } from '../../middleware/auth';
import { addMessageToSession, requireOwnedSession } from '../../service/Chat';
import { manageSessionUsers, checkIdleUsers } from '../sessionManager';

const configureSocket = (io: Server) => {
    io.use((socket, next) => {
        try {
            socket.data.user = verifyUser(socket.handshake.auth.token);
        } catch {
            return next(new Error('Unauthorized'));
        }
        next();
    });

    io.on('connection', (socket) => {
        const { userId, expiresAt } = socket.data.user;
        const expiry = setTimeout(() => socket.disconnect(true), expiresAt - Date.now());

        socket.on('joinSession', async (sessionId) => {
            try {
                const id = Number(sessionId);
                if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid session');
                await requireOwnedSession(id, userId);
                if (!socket.connected) return;
                const room = String(id);
                socket.join(room);
                manageSessionUsers.joinSession(room, socket.id);
            } catch {
                socket.emit('sessionError', 'Chat session unavailable');
            }
        });

        socket.on('message', async (sessionId, _userId, message) => {
            try {
                const id = Number(sessionId);
                if (!socket.rooms.has(String(id))) return;
                const { userMessage, botMessage } = await addMessageToSession(id, userId, message);
                io.to(String(id)).emit('message', userMessage);
                io.to(String(id)).emit('message', botMessage);
            } catch {
                socket.emit('sessionError', 'Failed to add message');
            }
        });

        const leaveSession = (sessionId: string | number) => {
            if (typeof sessionId !== 'string' && typeof sessionId !== 'number') return;
            const room = String(Number(sessionId));
            if (!socket.rooms.has(room)) return;
            manageSessionUsers.leaveSession(room, socket.id, io);
            socket.leave(room);
        };
        socket.on('leaveSession', leaveSession);
        socket.on('endSession', leaveSession);
        socket.on('disconnect', () => {
            clearTimeout(expiry);
            manageSessionUsers.disconnect(socket.id, io);
        });
    });

    setInterval(() => checkIdleUsers(io), 60 * 1000);
};

export default configureSocket;
