import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';
import { env } from './env.js';
import { User } from '../models/User.js';

let io;

export function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: env.allowedOrigins,
      credentials: true
    }
  });

  io.use(async (socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.replace('Bearer ', '');

      if (!token) return next();

      const payload = jwt.verify(token, env.jwtAccessSecret);
      const user = await User.findById(payload.sub).select('_id role mess name status');
      if (!user || user.status !== 'active') return next();

      socket.user = user;
      socket.join(`user:${user._id}`);
      if (user.mess) socket.join(`mess:${user.mess}`);
      socket.join(`role:${user.role}`);
      next();
    } catch (_error) {
      next();
    }
  });

  io.on('connection', (socket) => {
    socket.emit('socket:ready', { id: socket.id });
  });

  return io;
}

export function getIO() {
  return io;
}

export function emitToUser(userId, event, payload) {
  io?.to(`user:${userId}`).emit(event, payload);
}

export function emitToMess(messId, event, payload) {
  io?.to(`mess:${messId}`).emit(event, payload);
}

export function emitToRole(role, event, payload) {
  io?.to(`role:${role}`).emit(event, payload);
}
