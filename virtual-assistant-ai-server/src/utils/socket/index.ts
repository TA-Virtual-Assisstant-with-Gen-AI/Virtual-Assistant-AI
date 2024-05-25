import { Server } from 'socket.io';
import { addMessageToSession } from '../../service/Chat';
import { manageSessionUsers, checkIdleUsers } from '../sessionManager';

const configureSocket = (io: Server) => {
    io.on('connection', (socket) => {
        console.log('a user connected');

        socket.on('joinSession', (sessionId) => {
            manageSessionUsers.joinSession(sessionId, socket.id);
            socket.join(sessionId);
            console.log(`User ${socket.id} joined session ${sessionId}`);
        });

        socket.on('message', async (sessionId, userId, message) => {
            const { userMessage, botMessage } = await addMessageToSession(sessionId, userId, message);
            io.to(sessionId).emit('message', userMessage);
            io.to(sessionId).emit('message', botMessage);
        });

        socket.on('leaveSession', (sessionId) => {
            manageSessionUsers.leaveSession(sessionId, socket.id, io);
            socket.leave(sessionId);
            console.log(`User ${socket.id} left session ${sessionId}`);
        });

        socket.on('disconnect', () => {
            console.log('user disconnected');
            manageSessionUsers.disconnect(socket.id, io);
        });
    });

    setInterval(() => checkIdleUsers(io), 60 * 1000);
};

export default configureSocket;
