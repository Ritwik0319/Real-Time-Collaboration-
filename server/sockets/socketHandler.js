import Message from '../models/Message.js';
import Document from '../models/Document.js';
import redisClient from '../config/redis.js';

export const setupSocketHandlers = (io) => {
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('setup', async (userData) => {
            if (userData && userData._id) {
                socket.join(userData._id);
                try {
                    if (redisClient.isOpen) {
                        await redisClient.set(`online:${userData._id}`, 'true');
                    }
                } catch(err) {}
                socket.emit('connected');
            }
        });

        // Chat Socket Handlers
        socket.on('join-team-room', (teamId) => {
            socket.join(teamId);
            console.log(`User joined team room: ${teamId}`);
        });

        socket.on('send-message', async (data) => {
            // data requires { teamId, senderId, message }
            try {
                const newMessage = new Message({
                    teamId: data.teamId,
                    senderId: data.senderId,
                    message: data.message,
                });
                await newMessage.save();

                const populatedMessage = await newMessage.populate('senderId', 'name');

                io.to(data.teamId).emit('receive-message', populatedMessage);
            } catch (error) {
                console.error('Error saving message', error);
            }
        });

        // Document Collaboration Handlers
        socket.on('join-document', (documentId) => {
            socket.join(documentId);
            console.log(`User joined document room: ${documentId}`);
        });

        socket.on('edit-document', async ({ documentId, content }) => {
            // Broadcast to other users in the room
            socket.to(documentId).emit('document-updated', content);

            // Optional: debounce save to DB or cache in Redis
            // We'll update mongoDB for persistence
            try {
                await Document.findByIdAndUpdate(documentId, { content });
            } catch (error) {
                console.error('Error saving document', error);
            }
        });

        socket.on('disconnect', async () => {
            console.log('User disconnected');
            // Hard to know which user _id disconnected just from socket unless we keep a map, 
            // but for simplicity we rely on 'setup' for connect and ignore disconnect cleanup of redis for now
        });
    });
};
