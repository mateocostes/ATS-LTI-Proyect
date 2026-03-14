import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './infrastructure/config/env';
import { requestLogger } from './interfaces/middleware/requestLogger';
import { errorHandler } from './interfaces/middleware/errorHandler';
import { createApiRouter } from './interfaces/routes/index';

/**
 * Creates and configures the Express application.
 * Separating app creation from server bootstrap allows easy testing.
 */
export function createApp(): Application {
  const app = express();

  // ── Security ──────────────────────────────────────────────────────────────
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGINS,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
  );

  // ── Body parsing ──────────────────────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // ── HTTP logging ──────────────────────────────────────────────────────────
  if (env.NODE_ENV !== 'test') {
    app.use(requestLogger);
  }

  // ── API routes ────────────────────────────────────────────────────────────
  app.use('/api/v1', createApiRouter());

  // ── 404 handler ───────────────────────────────────────────────────────────
  app.use((_req, res) => {
    res.status(404).json({ status: 'error', message: 'Route not found' });
  });

  // ── Global error handler (must be last) ───────────────────────────────────
  app.use(errorHandler);

  return app;
}
