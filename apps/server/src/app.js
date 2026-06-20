import cookieParser from 'cookie-parser';
import express from 'express';
import morgan from 'morgan';
import { applySanitizers, applySecurity } from './middleware/security.js';
import { errorHandler, notFound } from './middleware/error.js';
import apiRoutes from './routes/index.js';

export function createApp() {
  const app = express();

  applySecurity(app);
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(cookieParser());
  applySanitizers(app);
  app.use(morgan('dev'));

  app.get('/health', (_req, res) => {
    res.json({
      success: true,
      service: 'mess-manager-api',
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api/v1', apiRoutes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
