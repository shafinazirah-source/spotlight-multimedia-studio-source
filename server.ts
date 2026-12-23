import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const apiKey = process.env.GEMINI_API_KEY;
const hasValidKey = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');

const ai = hasValidKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
        retryOptions: { attempts: 1 },
      },
    })
  : null;

const audioAi = hasValidKey
  ? new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
        retryOptions: { attempts: 1 },
      },
    })
  : null;

const NO_SDK_RETRIES = { retries: { strategy: 'none' as const } };

// In-memory TTS audio cache + Free-Tier per-model quota guards
const TTS_CACHE_LIMIT = 200;
const ttsCache = new Map<string, { audioBase64: string; mimeType: string }>();
const ttsRecentTimestamps: Record<'lite' | 'flash', number[]> = {
  lite: [],
  flash: [],
};
const ttsCooldownUntil: Record<'lite' | 'flash', number> = {
  lite: 0,
  flash: 0,
};

function isRateLimitError(error: unknown): boolean {
  const errObj = error as { status?: number; message?: string };
  if (errObj?.status === 429) return true;
  const msg = String(errObj?.message || error || '');
  return /429|rate limit|quota|resource_exhausted/i.test(msg);
}

function getLongCooldownMs(error: unknown): number {
  const msg = String((error as { message?: string })?.message || error || '');
  // If daily quota is exhausted, hold cooldown for 10 minutes instead of hammering 429 every minute
  if (/per day/i.test(msg)) return 10 * 60_000;
  return 62_000;
}

function recordTtsAttempt(tier: 'lite' | 'flash') {
  const now = Date.now();
  const list = ttsRecentTimestamps[tier];
  list.push(now);
  while (list.length > 0 && now - list[0] > 62_000) {
    list.shift();
  }
}

function canCallGeminiTts(tier: 'lite' | 'flash'): boolean {
  const now = Date.now();
  if (now < ttsCooldownUntil[tier]) return false;
  const list = ttsRecentTimestamps[tier];
  while (list.length > 0 && now - list[0] > 62_000) {
    list.shift();
  }
  return list.length < 5;
}

function cacheTtsResult(key: string, value: { audioBase64: string; mimeType: string }) {
  if (ttsCache.size >= TTS_CACHE_LIMIT) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

function truncateAtSentenceBoundary(text: string, maxLen: number): string {
  const normalized = text.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (normalized.length <= maxLen) return normalized;
  const slice = normalized.slice(0, maxLen);
  const lastBoundary = Math.max(
    slice.lastIndexOf('\n\n'),
    slice.lastIndexOf('. '),
    slice.lastIndexOf('! '),
    slice.lastIndexOf('? '),
    slice.lastIndexOf('.\n'),
    slice.lastIndexOf('?\n'),
    slice.lastIndexOf('!\n'),
    slice.lastIndexOf('; '),
  );
  if (lastBoundary > Math.floor(maxLen * 0.5)) {
    return slice.slice(0, lastBoundary + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > Math.floor(maxLen * 0.5) ? slice.slice(0, lastSpace) : slice).trim();
}

function getRetryAfterSec(): number {
  const now = Date.now();
  const candidates: number[] = [];
  (['lite', 'flash'] as const).forEach((tier) => {
    if (now < ttsCooldownUntil[tier]) {
      candidates.push(Math.ceil((ttsCooldownUntil[tier] - now) / 1000));
    } else if (ttsRecentTimestamps[tier].length >= 3) {
      const oldest = ttsRecentTimestamps[tier][0];
      candidates.push(Math.max(1, Math.ceil((oldest + 62_000 - now) / 1000)));
    }
  });
  if (candidates.length === 0) return 15;
  return Math.max(5, Math.min(60, Math.min(...candidates)));
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use((_req, res, next) => {
    res.setHeader('Permissions-Policy', 'microphone=(self)');
    next();
  });
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', aiConfigured: Boolean(ai) });
  });

  const detectExplicitLanguageOverride = (question: unknown): 'en' | 'ms' | null => {
    const q = String(question || '').toLowerCase();
    if (
      /\b(in english|speak english|explain in english|answer in english|reply in english|bahasa inggeris|dalam bi|versi english|english please)\b/i.test(
        q,
      )
    ) {
      return 'en';
    }
    if (
      /\b(in malay|in bahasa melayu|speak malay|explain in malay|answer in malay|reply in malay|dalam bahasa melayu|bahasa melayu|dalam bm|cakap melayu|versi melayu|melayu please)\b/i.test(
        q,
      )
    ) {
      return 'ms';
    }
    return null;
  };

  const buildBungaRequest = (body: {
    question?: unknown;
    chapterTitle?: unknown;
    lessonTitle?: unknown;
    contextSummary?: unknown;
    allChaptersSummary?: unknown;
    preferredLanguage?: unknown;
    history?: unknown;
  }) => {
    const {
      question,
      chapterTitle,
      lessonTitle,
      contextSummary,
      allChaptersSummary,
      preferredLanguage,
      history,
    } = body ?? {};
    const explicitOverride = detectExplicitLanguageOverride(question);
    const effectiveLanguage = explicitOverride ?? (preferredLanguage === 'ms' ? 'ms' : preferredLanguage === 'en' ? 'en' : 'auto');

    const langRule =
      effectiveLanguage === 'ms'
        ? 'Reply strictly in natural, casual, everyday Malaysian Bahasa Melayu (Bahasa Melayu Malaysia)—like a friendly young Malaysian friend chatting comfortably with a student. Use relaxed, warm Malaysian phrasing (such as "Sebenarnya senang je", "Ha, macam ni", "Kalau kita tengok", "Okay, senang cerita", "Yang menariknya") while keeping explanations clear and polite. Avoid stiff textbook or formal newsreader language (avoid "merupakan", "adalah merupakan", "dengan demikian", "justeru", "hendaklah"). NEVER use Indonesian words or slang (such as "bisa", "nggak", "gak", "gimana", "banget", "kalian", "dong", "sih", "aja", "teman-teman", "udah", "kayak"). Keep official software/app names (like Microsoft Publisher, Canva, Windows Movie Maker) intact without mixing English sentences.'
        : effectiveLanguage === 'en'
          ? 'Reply strictly in natural, casual, everyday conversational English—like a friendly friend or easygoing tutor chatting face-to-face. Use natural contractions ("it\'s", "you\'ll", "that\'s", "let\'s", "we\'re") and relaxed spoken transitions (like "Okay, so basically", "Think of it like this", "It\'s actually pretty simple", "Here\'s the fun part"). Avoid stiff presenter intros (do NOT start every reply with "Hello there, I am so glad you asked" or "Welcome to..."), textbook wording, or formal narration. Do NOT mix Bahasa Melayu words into your reply unless quoting a requested textbook term.'
          : 'Automatically match the exact language the student used: if they spoke Malay, reply strictly in natural, casual everyday Malaysian Bahasa Melayu (never Indonesian, never stiff textbook wording); if they spoke English, reply strictly in natural, casual conversational English with contractions. Keep the entire reply in one consistent language—never mix Malay and English awkwardly.';

    const systemInstruction =
      'You are BUNGA, a warm, easygoing, friendly female multimedia buddy chatting casually with a student about "Spotlight On Multimedia and Publications" by Jennifer Gipp. ' +
      `${langRule} ` +
      'Sound like a real person talking patiently and comfortably to a friend—relaxed, warm, approachable, and genuinely encouraging. Never sound like you are reading a script, presenting on stage, or lecturing from a textbook. ' +
      'Vary your sentence openings and rhythm naturally so every answer feels fresh and human. Keep explanations very clear, simple, and easy to follow: write 2 to 3 smooth, unhurried sentences (about 35 to 60 words total) with everyday phrasing and smooth connections between ideas. ' +
      'Place commas, full stops, and question marks naturally so spoken delivery stays calm, unhurried, and breathes comfortably with clear short pauses between phrases and sentences. Use at most 2 short paragraphs separated by a blank line. ' +
      'Never use markdown, asterisks, bullet symbols, hash signs, or emojis. ' +
      'When relevant, casually mention original textbook tools (Microsoft Publisher, Windows Movie Maker, WYSIWYG, pasteboard, layout guides, handles, WordArt, storyboard/timeline) versus modern ones (Canva, Photoshop, Illustrator, CapCut, Audacity). ' +
      'Do not invent fake textbook page numbers.';

    const recentHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map((m: { role?: string; text?: string }) =>
            `${m.role === 'user' ? 'Student' : 'BUNGA'}: ${String(m.text || '').slice(0, 280)}`,
          )
          .join('\n')
      : '';

    const prompt = [
      chapterTitle ? `Current Chapter: ${String(chapterTitle).slice(0, 180)}` : '',
      lessonTitle ? `Current Lesson: ${String(lessonTitle).slice(0, 180)}` : '',
      contextSummary ? `Current Lesson Context:\n${String(contextSummary).slice(0, 1600)}` : '',
      allChaptersSummary ? `Full Textbook Chapter Overview:\n${String(allChaptersSummary).slice(0, 2200)}` : '',
      recentHistory ? `Recent Conversation:\n${recentHistory}` : '',
      `Student Said: ${String(question || '').trim().slice(0, 500)}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    return { systemInstruction, prompt, effectiveLanguage };
  };

  // Free-Tier multi-model failover guards & short response cache for BUNGA chat.
  // Prioritize fast, higher-RPM gemini-3.5-flash-lite first so voice replies arrive quickly
  // and keep browser audio autoplay smooth on iPad, mobile, and desktop.
  type AskModelId = 'gemini-3.5-flash-lite' | 'gemini-helium' | 'gemini-4-hydrogen';
  const ASK_MODEL_ORDER: Array<{ id: AskModelId; thinkingLevel: 'minimal' | 'low'; rpmLimit: number }> = [
    { id: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal', rpmLimit: 10 },
    { id: 'gemini-helium', thinkingLevel: 'minimal', rpmLimit: 5 },
    { id: 'gemini-4-hydrogen', thinkingLevel: 'low', rpmLimit: 5 },
  ];
  const askCooldownUntil: Record<AskModelId, number> = {
    'gemini-helium': 0,
    'gemini-3.5-flash-lite': 0,
    'gemini-4-hydrogen': 0,
  };
  const askRecentTs: Record<AskModelId, number[]> = {
    'gemini-helium': [],
    'gemini-3.5-flash-lite': [],
    'gemini-4-hydrogen': [],
  };
  const ASK_CACHE_LIMIT = 80;
  const askAnswerCache = new Map<string, string>();

  const pruneAskWindow = (id: AskModelId) => {
    const now = Date.now();
    const list = askRecentTs[id];
    while (list.length > 0 && now - list[0] > 62_000) {
      list.shift();
    }
  };

  const canUseAskModel = (id: AskModelId, rpmLimit: number): boolean => {
    if (Date.now() < askCooldownUntil[id]) return false;
    pruneAskWindow(id);
    return askRecentTs[id].length < rpmLimit;
  };

  const recordAskAttempt = (id: AskModelId) => {
    pruneAskWindow(id);
    askRecentTs[id].push(Date.now());
  };

  const parseRetryAfterMs = (error: unknown): number => {
    const msg = String((error as { message?: string })?.message || error || '');
    if (/per day/i.test(msg)) return 10 * 60_000;
    const match = msg.match(/retry in\s+(\d+)\s*s/i);
    if (match) {
      return Math.max(4_000, Math.min(62_000, (Number(match[1]) + 2) * 1000));
    }
    return 18_000;
  };

  const getAskRetryAfterSec = (): number => {
    const now = Date.now();
    const waits = ASK_MODEL_ORDER.map((m) => {
      if (now < askCooldownUntil[m.id]) {
        return Math.ceil((askCooldownUntil[m.id] - now) / 1000);
      }
      pruneAskWindow(m.id);
      if (askRecentTs[m.id].length >= m.rpmLimit) {
        return Math.max(2, Math.ceil((askRecentTs[m.id][0] + 62_000 - now) / 1000));
      }
      return 3;
    });
    return Math.max(3, Math.min(60, Math.min(...waits)));
  };

  const makeAskCacheKey = (body: {
    question?: unknown;
    chapterTitle?: unknown;
    lessonTitle?: unknown;
    preferredLanguage?: unknown;
    history?: unknown;
  }): string | null => {
    const q = String(body?.question || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!q || q.length > 160) return null;
    // Only cache standalone/opening questions so multi-turn follow-ups always stay contextual
    if (Array.isArray(body?.history) && body.history.length > 2) return null;
    const explicitOverride = detectExplicitLanguageOverride(body?.question);
    return [
      String(explicitOverride || body?.preferredLanguage || 'auto'),
      String(body?.chapterTitle || ''),
      String(body?.lessonTitle || ''),
      q,
    ].join('|');
  };

  const cacheAskAnswer = (key: string | null, answer: string) => {
    if (!key || !answer) return;
    if (askAnswerCache.size >= ASK_CACHE_LIMIT) {
      const oldest = askAnswerCache.keys().next().value;
      if (oldest) askAnswerCache.delete(oldest);
    }
    askAnswerCache.set(key, answer);
  };

  const getCandidateAskModels = () => {
    const available = ASK_MODEL_ORDER.filter((m) => canUseAskModel(m.id, m.rpmLimit));
    if (available.length > 0) return available;
    // If all hit soft local window, try whichever model's cooldown expires soonest
    return [...ASK_MODEL_ORDER].sort((a, b) => askCooldownUntil[a.id] - askCooldownUntil[b.id]);
  };

  app.post('/api/ai/ask', async (req, res) => {
    try {
      const { question } = req.body ?? {};
      if (!question || typeof question !== 'string' || question.trim().length === 0) {
        return res.status(400).json({ error: 'Please provide a question for BUNGA.' });
      }

      if (!ai) {
        return res.status(503).json({
          error: 'AI_KEY_MISSING',
          message: 'Gemini API key is not configured on the server.',
        });
      }

      const cacheKey = makeAskCacheKey(req.body ?? {});
      const cached = cacheKey ? askAnswerCache.get(cacheKey) : undefined;
      if (cached) {
        return res.json({ answer: cached, cached: true });
      }

      const { systemInstruction, prompt } = buildBungaRequest(req.body ?? {});
      const candidates = getCandidateAskModels();
      let allRateLimited = true;
      let lastNonRateError: unknown = null;

      for (const candidate of candidates) {
        recordAskAttempt(candidate.id);
        try {
          const interaction = await Promise.race([
            ai.interactions.create(
              {
                model: candidate.id,
                input: prompt,
                system_instruction: systemInstruction,
                generation_config: {
                  thinking_level: candidate.thinkingLevel,
                },
                store: false,
              },
              NO_SDK_RETRIES,
            ),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error(`ASK_TIMEOUT:${candidate.id}`)), 10_000),
            ),
          ]);
          const answer = interaction.output_text?.trim();
          if (answer) {
            cacheAskAnswer(cacheKey, answer);
            return res.json({ answer });
          }
          allRateLimited = false;
        } catch (err: unknown) {
          if (isRateLimitError(err)) {
            askCooldownUntil[candidate.id] = Date.now() + parseRetryAfterMs(err);
          } else {
            allRateLimited = false;
            lastNonRateError = err;
            console.warn(`AI ask (${candidate.id}) error:`, (err as { message?: string })?.message || err);
          }
        }
      }

      if (allRateLimited) {
        return res.status(429).json({
          error: 'RATE_LIMITED',
          rateLimited: true,
          retryAfterSec: getAskRetryAfterSec(),
          message: 'BUNGA is briefly busy. Please retry in a few seconds.',
        });
      }

      const errObj = lastNonRateError as { status?: number; message?: string } | null;
      return res.status(errObj?.status && errObj.status >= 400 ? errObj.status : 502).json({
        error: 'AI_REQUEST_FAILED',
        message: errObj?.message || 'Unable to reach BUNGA AI assistant right now.',
      });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      console.error('AI ask error:', errObj?.message || error);
      return res.status(errObj?.status && errObj.status >= 400 ? errObj.status : 500).json({
        error: 'AI_REQUEST_FAILED',
        message: errObj?.message || 'Unable to reach BUNGA AI assistant right now.',
      });
    }
  });

  app.post('/api/ai/ask-stream', async (req, res) => {
    const { question } = req.body ?? {};
    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      return res.status(400).json({ error: 'Please provide a question for BUNGA.' });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'AI_KEY_MISSING',
        message: 'Gemini API key is not configured on the server.',
      });
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let clientClosed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientClosed = true;
      }
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (clientClosed || res.writableEnded) return;
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const cacheKey = makeAskCacheKey(req.body ?? {});
      const cached = cacheKey ? askAnswerCache.get(cacheKey) : undefined;
      if (cached) {
        writeEvent({ delta: cached });
        writeEvent({ done: true, answer: cached, cached: true });
        if (!res.writableEnded) res.end();
        return;
      }

      const { systemInstruction, prompt } = buildBungaRequest(req.body ?? {});
      const candidates = getCandidateAskModels();
      let allRateLimited = true;
      let lastNonRateError: unknown = null;

      for (const candidate of candidates) {
        if (clientClosed) break;
        recordAskAttempt(candidate.id);
        let fullAnswer = '';
        let emittedAny = false;
        try {
          const stream = await Promise.race([
            ai.interactions.create(
              {
                model: candidate.id,
                input: prompt,
                system_instruction: systemInstruction,
                generation_config: {
                  thinking_level: candidate.thinkingLevel,
                },
                stream: true,
                store: false,
              },
              NO_SDK_RETRIES,
            ),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error(`STREAM_OPEN_TIMEOUT:${candidate.id}`)), 9_000),
            ),
          ]);

          for await (const event of stream) {
            if (clientClosed) break;
            if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
              emittedAny = true;
              fullAnswer += event.delta.text;
              writeEvent({ delta: event.delta.text });
            }
          }

          if (clientClosed) {
            if (!res.writableEnded) res.end();
            return;
          }

          const trimmed = fullAnswer.trim();
          if (trimmed) {
            cacheAskAnswer(cacheKey, trimmed);
            writeEvent({ done: true, answer: trimmed });
            if (!res.writableEnded) res.end();
            return;
          }
          if (emittedAny) break;
          allRateLimited = false;
        } catch (err: unknown) {
          if (emittedAny) {
            // Do not stitch a second model mid-sentence if partial text was already streamed
            if (fullAnswer.trim()) {
              writeEvent({ done: true, answer: fullAnswer.trim() });
              if (!res.writableEnded) res.end();
              return;
            }
          }
          if (isRateLimitError(err)) {
            askCooldownUntil[candidate.id] = Date.now() + parseRetryAfterMs(err);
          } else {
            allRateLimited = false;
            lastNonRateError = err;
            console.warn(`AI ask-stream (${candidate.id}) error:`, (err as { message?: string })?.message || err);
          }
        }
      }

      if (clientClosed) {
        if (!res.writableEnded) res.end();
        return;
      }

      if (allRateLimited) {
        writeEvent({
          rateLimited: true,
          retryAfterSec: getAskRetryAfterSec(),
          error: 'RATE_LIMITED',
          message: 'BUNGA is briefly busy. Please try again in a few seconds.',
        });
      } else {
        writeEvent({
          error: 'AI_REQUEST_FAILED',
          message: (lastNonRateError as { message?: string })?.message || 'Unable to reach BUNGA AI assistant right now.',
        });
      }
      if (!res.writableEnded) res.end();
    } catch (error: unknown) {
      const errObj = error as { message?: string };
      console.error('AI ask-stream error:', errObj?.message || error);
      writeEvent({
        error: 'AI_REQUEST_FAILED',
        message: errObj?.message || 'Unable to reach BUNGA AI assistant right now.',
      });
      if (!res.writableEnded) res.end();
    }
  });

  app.post('/api/ai/transcribe', async (req, res) => {
    try {
      const { audioBase64, mimeType, preferredLanguage } = req.body ?? {};
      if (!audioBase64 || typeof audioBase64 !== 'string') {
        return res.status(400).json({ error: 'Audio data is required for transcription.' });
      }

      if (!audioAi) {
        return res.status(503).json({
          error: 'AI_KEY_MISSING',
          message: 'Gemini API key is not configured for audio transcription.',
        });
      }

      const safeMime =
        typeof mimeType === 'string' && mimeType.startsWith('audio/')
          ? mimeType.split(';')[0]
          : 'audio/webm';

      const langHint =
        preferredLanguage === 'ms'
          ? 'The speaker is speaking standard Malaysian Bahasa Melayu (ms-MY). Transcribe accurately word for word in proper Malaysian Bahasa Melayu. Return only the transcript text.'
          : preferredLanguage === 'en'
            ? 'The speaker is speaking English. Transcribe accurately word for word in proper English. Return only the transcript text.'
            : 'Transcribe this spoken message accurately word for word (either Malaysian Bahasa Melayu or English). Return only the transcript text.';

      const interaction = await audioAi.interactions.create(
        {
          model: 'gemini-3.5-transcribe',
          input: [
            {
              type: 'audio',
              data: audioBase64,
              mime_type: safeMime,
            },
            {
              type: 'text',
              text: langHint,
            },
          ],
          store: false,
        },
        NO_SDK_RETRIES,
      );

      const transcript = interaction.output_text?.trim() || '';
      return res.json({ transcript });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      console.error('AI transcribe error:', errObj?.message || error);
      return res.status(errObj?.status && errObj.status >= 400 ? errObj.status : 500).json({
        error: 'TRANSCRIBE_FAILED',
        message: errObj?.message || 'Unable to transcribe audio right now.',
      });
    }
  });

  app.post('/api/ai/tts', async (req, res) => {
    try {
      const { text, language, voice, styleMode } = req.body ?? {};
      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        return res.status(400).json({ error: 'Text is required for speech synthesis.' });
      }

      const cleanText = truncateAtSentenceBoundary(text, 1800);
      const requestedLang = language === 'ms-MY' ? 'ms-MY' : 'en-US';
      const isBungaMode = styleMode === 'bunga';
      // Use 'Aoede' consistently for both Bahasa Melayu and English across the entire website.
      const selectedVoice = 'Aoede';
      const cacheVersion = isBungaMode
        ? requestedLang === 'ms-MY'
          ? 'bunga-ms-v8'
          : 'bunga-en-v8'
        : requestedLang === 'ms-MY'
          ? 'v6'
          : 'v5';
      const cacheKey = `${requestedLang}|${selectedVoice}|${cacheVersion}|${cleanText}`;

      // 1. Serve cached studio audio immediately (avoids consuming quota on Replay/repeated cards)
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      if (!audioAi) {
        return res.json({ fallback: 'browser', reason: 'unconfigured' });
      }

      const speechStyle = isBungaMode
        ? requestedLang === 'ms-MY'
          ? 'Speak at a slightly slower, comfortable, unhurried pace like a friendly, warm, patient Malaysian Malay woman (perempuan Melayu Malaysia) having a relaxed everyday conversation with a student—NOT a formal newsreader, announcer, or text-to-speech robot. Use authentic Peninsular/Kuala Lumpur Malaysian Malay pronunciation and accent, pronouncing every Malay word accurately, clearly, and distinctly so each word is easy to hear and understand, while keeping smooth, natural connections between words so sentences still flow gently. Never rush through sentences. Strictly NO Indonesian pronunciation, NO Indonesian accent, NO Indonesian speaking patterns, and NO robotic, monotone, stiff, or mechanical delivery. Use warm, natural human intonation and gentle pitch variation. Respect every punctuation mark with calm, natural breathing: add short, clear pauses at commas (,) and between phrases; pause comfortably after every full stop (.) before starting the next sentence; lift intonation warmly and naturally on questions (?); pronounce English multimedia terms and software names clearly and naturally.'
          : 'Speak at a slightly slower, comfortable, unhurried pace like a friendly, warm, patient English-speaking woman having a relaxed everyday conversation with a student—NOT a formal newsreader, presenter, or text-to-speech robot reading from a screen. Maintain clear, natural English pronunciation, pronouncing every word clearly and distinctly so each word is easy to hear and understand, while keeping smooth, natural connections between words so sentences flow warmly without sounding choppy or rushed. Never rush through sentences. Use natural human-like intonation, gentle stress on key ideas, and warm pitch variation—never robotic, monotone, stiff, flat, or mechanical. Respect every punctuation mark with calm, natural breathing: add short, natural pauses at commas (,) and between phrases; pause comfortably after every full stop (.) before starting the next sentence; use genuine rising intonation on questions (?); explain concepts warmly and patiently.'
        : requestedLang === 'ms-MY'
          ? 'Real, relaxed, friendly Malaysian Malay female speaker (perempuan Melayu Malaysia) chatting casually with a student like a close friend—NOT reading a script, news, or formal textbook aloud. Use authentic Malaysian Malay pronunciation (native Kuala Lumpur/Peninsular Malaysian accent), soft natural vowel endings, warm approachable tone, and comfortable everyday rhythm. Strictly NO Indonesian pronunciation, NO Indonesian accent, NO robotic or monotone delivery, and NO stiff formal narration. Pacing and pauses: speak comfortably and naturally; pause clearly after every full stop (.) so each idea finishes cleanly; take a shorter relaxed breath pause after commas (,); lift tone naturally for questions (?); leave a comfortable pause between separate points or paragraphs; vary intonation naturally so it feels like a genuine friendly conversation. Pronounce software names naturally.'
          : 'Warm, relaxed, friendly native English-speaking female tutor having a natural, casual conversation with a student—NOT a formal presenter, newsreader, or narrator reading a script. Keep fluent, authentic English pronunciation, clear articulation, natural word stress, and expressive human intonation (never robotic, monotone, stiff, or male, and never pronouncing English words with a Malay accent). Sentence delivery and pauses: do NOT rush; speak at a calm, easy conversational pace; pause naturally after every full stop (.) so each sentence feels complete before starting the next; take a shorter gentle breath pause after commas (,); use genuine rising questioning intonation on questions (?); leave a clear pause between paragraphs or separate points; vary pacing and tone naturally across sentences so it never sounds flat or uniform; gently emphasize important multimedia terms so students hear them clearly.';

      const synthesizeWithModel = async (
        tier: 'lite' | 'flash',
        modelName: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts',
      ) => {
        recordTtsAttempt(tier);
        const modelTimeoutMs = tier === 'flash' ? 14_000 : 10_000;
        return Promise.race([
          audioAi.interactions.create(
            {
              model: modelName,
              input: [
                {
                  type: 'text',
                  text: cleanText,
                  annotations: [
                    {
                      type: 'speech_metadata',
                      style: speechStyle,
                    },
                  ],
                },
              ],
              response_format: { type: 'audio' },
              generation_config: {
                speech_config: [
                  {
                    language: requestedLang,
                    voice: selectedVoice,
                  },
                ],
              },
              store: false,
            },
            NO_SDK_RETRIES,
          ),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error(`TTS_TIMEOUT:${tier}`)), modelTimeoutMs),
          ),
        ]);
      };

      // Prioritize the flagship expressive gemini-3.8-flash-tts model FIRST for BOTH Malay and English
      // so every chapter, widget, audio button, and BUNGA reply maintains the exact same voice timbre,
      // natural warmth, and punctuation pauses. Automatically fail over to lite only on rate-limit/error.
      const modelOrder: Array<{
        tier: 'lite' | 'flash';
        modelName: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts';
      }> = [
        { tier: 'flash', modelName: 'gemini-3.8-flash-tts' },
        { tier: 'lite', modelName: 'gemini-3.8-flash-lite-tts' },
      ];

      let interaction: { output_audio?: { data?: string; mime_type?: string } } | null = null;
      let hitRateLimit = false;

      for (const candidate of modelOrder) {
        if (interaction?.output_audio?.data) break;
        if (!canCallGeminiTts(candidate.tier)) {
          hitRateLimit = true;
          continue;
        }
        try {
          interaction = await synthesizeWithModel(candidate.tier, candidate.modelName);
          if (interaction?.output_audio?.data) {
            hitRateLimit = false;
            break;
          }
        } catch (err: unknown) {
          if (isRateLimitError(err)) {
            hitRateLimit = true;
            ttsCooldownUntil[candidate.tier] = Date.now() + getLongCooldownMs(err);
          } else {
            console.warn(
              `TTS ${candidate.tier} error:`,
              (err as { message?: string })?.message || err,
            );
          }
        }
      }

      const audio = interaction?.output_audio;
      if (!audio?.data) {
        return res.json({
          fallback: 'browser',
          ...(hitRateLimit ? { rateLimited: true, retryAfterSec: getRetryAfterSec() } : {}),
        });
      }

      const payload = {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      };
      cacheTtsResult(cacheKey, payload);
      return res.json(payload);
    } catch (error: unknown) {
      if (isRateLimitError(error)) {
        return res.json({ fallback: 'browser', rateLimited: true, retryAfterSec: getRetryAfterSec() });
      }
      const errObj = error as { message?: string };
      console.error('AI TTS error:', errObj?.message || error);
      return res.json({ fallback: 'browser' });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Spotlight Multimedia Studio running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
