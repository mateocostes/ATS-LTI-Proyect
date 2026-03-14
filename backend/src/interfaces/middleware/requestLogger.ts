import morgan from 'morgan';
import { logger } from '../../infrastructure/logger/logger';
import { StreamOptions } from 'morgan';

/**
 * Pipe Morgan HTTP request logs through Winston.
 */
const stream: StreamOptions = {
  write: (message: string) => logger.http(message.trim()),
};

export const requestLogger = morgan('combined', { stream });
