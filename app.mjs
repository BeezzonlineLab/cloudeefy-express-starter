import express from 'express';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.get('/health', (_request, response) => response.json({ status: 'ok' }));
  app.get('/', (_request, response) => response.json({ message: 'Express is running' }));
  return app;
}
