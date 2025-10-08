import http from 'http';
import { Server } from 'socket.io';
import { ENV } from './config/env.js';
import app from './app.js';
import { log } from './config/logger.js';

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: ENV.CLIENT_ORIGIN, methods: ['GET','POST','PUT','DELETE'], credentials: true }
});

// Basic real-time channel (extend later)
io.on('connection', (socket) => {
  log.info('Socket connected', socket.id);
  socket.on('disconnect', () => log.info('Socket disconnected', socket.id));
});

// Example: emit when news is created (you can emit from controllers via io)
// For quick access elsewhere, you could export io or attach to app:
app.set('io', io);

server.listen(ENV.PORT, () => {
  log.info(`API running on http://localhost:${ENV.PORT} [${ENV.NODE_ENV}]`);
});
