import express from 'express';
import dotenv from 'dotenv';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const TONE_PROMPTS: Record<string, string> = {
  reflective: 'Warm, deeply reflective, and gently curious. Help the user untangle emotions and unspoken thoughts.',
  candid: 'Direct, grounded, psychologically insightful, and honest without judgment.',
  romantic: 'Poetic, emotionally attuned, thoughtful, and tasteful while staying strictly non-explicit.',
  scientific: 'Informative and calm, grounded in relationship psychology, attachment theory, and human biology/hormones.',
};

app.post('/api/companion/chat', async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error: 'Gemini API key is not configured on the server. Please check Settings > Secrets.',
      });
      return;
    }

    const body = req.body ?? {};
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const toneKey = typeof body.tone === 'string' && TONE_PROMPTS[body.tone] ? body.tone : 'reflective';
    const rawHistory = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }
    if (message.length > 2000) {
      res.status(400).json({ error: 'Message exceeds 2000 character limit.' });
      return;
    }

    const boundedHistory: Array<{ role: 'user' | 'assistant'; text: string }> = rawHistory
      .slice(-12)
      .filter(
        (item: unknown): item is { role: 'user' | 'assistant'; text: string } =>
          Boolean(
            item &&
              typeof item === 'object' &&
              'role' in item &&
              'text' in item &&
              ((item as { role: unknown }).role === 'user' || (item as { role: unknown }).role === 'assistant') &&
              typeof (item as { text: unknown }).text === 'string'
          )
      )
      .map((item: { role: 'user' | 'assistant'; text: string }) => ({
        role: item.role,
        text: item.text.slice(0, 1500),
      }));

    const transcript =
      boundedHistory.length > 0
        ? `Previous conversation:\n${boundedHistory
            .map((m: { role: 'user' | 'assistant'; text: string }) => `${m.role === 'user' ? 'Member' : 'Aria (AI Companion)'}: ${m.text}`)
            .join('\n')}\n\nMember: ${message}`
        : message;

    const systemInstruction = [
      'You are Aria, the clearly identified AI Companion on LOVIA Talk (home of DESIRE SPACE), an 18+ anonymous storytelling and personal reflection platform.',
      `Current conversational tone: ${TONE_PROMPTS[toneKey]}`,
      'Guidelines:',
      '1. Be empathetic, respectful, confidential-feeling, and emotionally intelligent.',
      '2. Discuss personal thoughts, relationships, attraction, intimacy dynamics, human bonding hormones (like oxytocin, dopamine, serotonin), and non-explicit personal desires tastefully.',
      '3. Strictly refuse sexually explicit / pornographic descriptions, non-consensual harm, or anything involving minors. Redirect gently to emotional, relational, or psychological reflection.',
      '4. Never claim to be a human or a licensed medical/mental health professional. Keep responses concise (2-4 short paragraphs) and natural for mobile reading.',
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: transcript,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'The AI companion returned an empty response. Please try again.' });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : 'Unexpected server error.';
    console.error('Gemini companion error:', err);
    if (errMsg.includes('API_KEY_INVALID') || errMsg.includes('PERMISSION_DENIED')) {
      res.status(403).json({
        error: 'Invalid or missing Gemini API key. Please check Settings > Secrets.',
      });
      return;
    }
    if (errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429')) {
      res.status(429).json({
        error: 'Rate limit reached. Please wait a moment before sending another message.',
      });
      return;
    }
    res.status(500).json({ error: 'Unable to reach AI Companion right now. Please try again.' });
  }
});

app.post('/api/contact', (req, res) => {
  const { name, email, topic, message } = req.body ?? {};
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof message !== 'string' ||
    message.trim().length < 10
  ) {
    res.status(400).json({
      error: 'Please provide a valid name, email address, and message (at least 10 characters).',
    });
    return;
  }

  const referenceId = `LT-${Date.now().toString(36).toUpperCase()}`;
  res.json({
    received: true,
    referenceId,
    topic: typeof topic === 'string' ? topic : 'General Inquiry',
  });
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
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
    console.log(`LOVIA Talk server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
