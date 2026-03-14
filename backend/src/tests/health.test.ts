import request from 'supertest';
import { createApp } from '../app';
import type { Application } from 'express';

interface HealthBody {
  status: string;
  timestamp: string;
  uptime: number;
}

interface ErrorBody {
  status: string;
  message: string;
}

describe('GET /api/v1/health', () => {
  let app: Application;

  beforeAll(() => {
    app = createApp();
  });

  it('returns 200 with status ok', async () => {
    const response = await request(app).get('/api/v1/health');
    const body = response.body as HealthBody;

    expect(response.status).toBe(200);
    expect(body.status).toBe('ok');
    expect(typeof body.timestamp).toBe('string');
    expect(typeof body.uptime).toBe('number');
  });

  it('returns 404 for unknown routes', async () => {
    const response = await request(app).get('/api/v1/unknown-route');
    const body = response.body as ErrorBody;

    expect(response.status).toBe(404);
    expect(body.status).toBe('error');
  });
});
