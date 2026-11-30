import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  evaluateWritingAnswerServer,
  generateExercisesPackServer,
  generateInteractiveSprintServer,
  generateLanguageAlphabetServer,
  HttpApiError,
  sendCoachChatTurnServer,
  translateQuickPhraseServer,
} from './serverGemini.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function asBodyObject(body: unknown): Record<string, unknown> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {};
  }
  return body as Record<string, unknown>;
}

function handleApiError(res: express.Response, err: unknown) {
  if (err instanceof HttpApiError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  const message = err instanceof Error ? err.message : 'تعذر معالجة الطلب حالياً.';
  res.status(500).json({ error: message });
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, mode: 'server-side-ai' });
  });

  app.post('/api/gemini/exercises', async (req, res) => {
    try {
      const data = await generateExercisesPackServer(asBodyObject(req.body));
      res.json(data);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  app.post('/api/gemini/evaluate-writing', async (req, res) => {
    try {
      const data = await evaluateWritingAnswerServer(asBodyObject(req.body));
      res.json(data);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const data = await sendCoachChatTurnServer(asBodyObject(req.body));
      res.json(data);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  app.post('/api/gemini/translate', async (req, res) => {
    try {
      const data = await translateQuickPhraseServer(asBodyObject(req.body));
      res.json(data);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  app.post('/api/gemini/sprint', async (req, res) => {
    try {
      const data = await generateInteractiveSprintServer(asBodyObject(req.body));
      res.json(data);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  app.post('/api/gemini/alphabet', async (req, res) => {
    try {
      const data = await generateLanguageAlphabetServer(asBodyObject(req.body));
      res.json(data);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    process.env.DISABLE_HMR = process.env.DISABLE_HMR || 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`My Language server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
