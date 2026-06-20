import http from 'http';
import mongoose from 'mongoose';
import { connectDatabase } from './config/db.js';
import { assertProductionEnv, env } from './config/env.js';
import { initSocket } from './config/socket.js';
import { createApp } from './app.js';

assertProductionEnv();

const app = createApp();
const server = http.createServer(app);
initSocket(server);

async function bootstrap() {
  await connectDatabase();
  server.listen(env.port, () => {
    console.log(`API server running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

process.on('SIGTERM', async () => {
  server.close(async () => {
    await mongoose.connection.close();
    process.exit(0);
  });
});
