import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.resolve(DATA_DIR, 'feedback.json');

const ALLOWED_EMOJIS = new Set(['❤️', '🥹', '😍', '🥰', '😭', '💖', '✨', '😘']);

interface CommentEntry {
  id: string;
  text: string;
  createdAt: string;
}

interface FeedbackStore {
  reactions: Record<string, number>;
  comments: CommentEntry[];
}

function readStore(): FeedbackStore {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { reactions: {}, comments: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<FeedbackStore>;
    return {
      reactions:
        parsed.reactions && typeof parsed.reactions === 'object'
          ? parsed.reactions
          : {},
      comments: Array.isArray(parsed.comments) ? parsed.comments : [],
    };
  } catch {
    return { reactions: {}, comments: [] };
  }
}

function writeStore(store: FeedbackStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DATA_FILE);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  // API: get saved reactions & comments
  app.get('/api/feedback', (_req: Request, res: Response) => {
    const store = readStore();
    res.json(store);
  });

  // API: save or swap an emoji reaction
  app.post('/api/feedback/react', (req: Request, res: Response) => {
    const emoji = typeof req.body?.emoji === 'string' ? req.body.emoji.trim() : '';
    const previousEmoji =
      typeof req.body?.previousEmoji === 'string' ? req.body.previousEmoji.trim() : '';
    if (!ALLOWED_EMOJIS.has(emoji)) {
      res.status(400).json({ error: 'Emoji inválido.' });
      return;
    }

    const store = readStore();
    if (previousEmoji && ALLOWED_EMOJIS.has(previousEmoji) && store.reactions[previousEmoji] > 0) {
      store.reactions[previousEmoji] = Math.max(0, store.reactions[previousEmoji] - 1);
      if (store.reactions[previousEmoji] === 0) {
        delete store.reactions[previousEmoji];
      }
    }
    store.reactions[emoji] = (store.reactions[emoji] || 0) + 1;
    writeStore(store);
    res.json(store);
  });

  // API: save a comment
  app.post('/api/feedback/comment', (req: Request, res: Response) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText || rawText.length > 1000) {
      res.status(400).json({ error: 'Comentário inválido.' });
      return;
    }

    const store = readStore();
    const entry: CommentEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: rawText,
      createdAt: new Date().toISOString(),
    };
    store.comments = [entry, ...store.comments].slice(0, 100);
    writeStore(store);
    res.json(store);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
