import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../../infrastructure/logger/logger';

interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

/**
 * Centralised error handler middleware.
 * Must be registered LAST in the Express middleware chain.
 */
export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // Zod validation errors → 422 Unprocessable Entity
  if (err instanceof ZodError) {
    res.status(422).json({
      status: 'error',
      message: 'Validation failed',
      errors: err.flatten().fieldErrors,
    });
    return;
  }

  // Domain conflict errors → 409 Conflict
  if (err.code === 'CONFLICT') {
    res.status(409).json({ status: 'error', message: err.message });
    return;
  }

  // Known operational errors with explicit status codes
  if (err.statusCode) {
    res.status(err.statusCode).json({ status: 'error', message: err.message });
    return;
  }

  // Fallback — unexpected error
  logger.error('Unhandled error', { err });
  res.status(500).json({ status: 'error', message: 'Internal server error' });
}
