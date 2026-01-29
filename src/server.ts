// src/server.ts
import express from 'express';
import { createServer } from 'http';
import { Server, Socket } from 'socket.io';
import path from 'path';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, '../public')));

// Basic server-to-client event typings (expand as needed)
interface ServerToClientEvents {
    offer: (id: string, description: any) => void;
    answer: (id: string, description: any) => void;
    candidate: (id: string, candidate: any) => void;
    broadcaster: () => void;
    watcher: (id: string) => void;
    disconnectPeer: (id: string) => void;
}

let broadcasterId: string | null = null;

io.on('connection', (socket: Socket) => {
    console.log('New connection:', socket.id);

    // A client announces itself as the broadcaster
    socket.on('broadcaster', () => {
        broadcasterId = socket.id;
        socket.broadcast.emit('broadcaster');
    });

    // A watcher joins and the server notifies the broadcaster
    socket.on('watcher', () => {
        if (broadcasterId) {
            io.to(broadcasterId).emit('watcher', socket.id);
        }
    });

    // WebRTC signaling: forward SDP and ICE candidates between peers
    socket.on('offer', (id: string, message: any) => {
        io.to(id).emit('offer', socket.id, message);
    });

    socket.on('answer', (id: string, message: any) => {
        io.to(id).emit('answer', socket.id, message);
    });

    socket.on('candidate', (id: string, message: any) => {
        io.to(id).emit('candidate', socket.id, message);
    });

    socket.on('disconnect', () => {
        io.emit('disconnectPeer', socket.id);
        if (socket.id === broadcasterId) {
            broadcasterId = null;
        }
    });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});