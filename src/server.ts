// src/server.ts
import express from 'express';
import { createServer } from 'http';
import { Server, Socket } from 'socket.io';
import path from 'path';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// Statik dosyaları sun (public klasörü)
app.use(express.static(path.join(__dirname, '../public')));

// İstemci tiplerini tanımlayalım (Best Practice)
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
    console.log('Yeni bağlantı:', socket.id);

    // Yayıncı olduğunu bildiren olay
    socket.on('broadcaster', () => {
        broadcasterId = socket.id;
        socket.broadcast.emit('broadcaster');
    });

    // İzleyici bağlandığında
    socket.on('watcher', () => {
        if (broadcasterId) {
            // Yayıncıya yeni bir izleyici geldiğini söyle
            io.to(broadcasterId).emit('watcher', socket.id);
        }
    });

    // WebRTC Sinyalleşme Olayları (SDP ve ICE Candidate değişimi)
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
            broadcasterId = null; // Yayıncı giderse temizle
        }
    });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});