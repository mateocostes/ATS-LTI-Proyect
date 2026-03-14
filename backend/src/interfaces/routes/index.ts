import { Router, Request, Response } from 'express';
import { createUserRouter } from './userRoutes';

/**
 * Root API router — mounts all feature routers under /api/v1.
 */
export function createApiRouter(): Router {
  const router = Router();

  // Health check
  router.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  // Feature routers
  router.use('/users', createUserRouter());

  return router;
}
