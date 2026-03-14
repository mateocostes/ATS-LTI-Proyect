import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './infrastructure/database/connection';
import { env } from './infrastructure/config/env';
import { logger } from './infrastructure/logger/logger';

async function bootstrap(): Promise<void> {
  const app = createApp();

  await connectDatabase();

  const server = app.listen(env.PORT, () => {
    logger.info(`Server running`, {
      port: env.PORT,
      env: env.NODE_ENV,
      health: `http://localhost:${env.PORT}/api/v1/health`,
    });
  });

  // ── Graceful shutdown ──────────────────────────────────────────────────────
  const shutdown = (signal: string): void => {
    logger.info(`${signal} received — shutting down gracefully`);
    server.close(() => {
      disconnectDatabase()
        .then(() => {
          logger.info('Server closed');
          process.exit(0);
        })
        .catch(() => process.exit(1));
    });

    // Force exit after 10s if still waiting
    setTimeout(() => {
      logger.error('Graceful shutdown timed out — forcing exit');
      process.exit(1);
    }, 10_000);
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled promise rejection', { reason });
    void shutdown('unhandledRejection');
  });
}

void bootstrap();
