import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Minimize2,
  Radio,
  Send,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { ChapterTheme, LessonData } from '../types/curriculum';
import { BungaSvg } from './BungaMascot';
import { soundFX } from '../utils/soundEffects';
import {
  detectMalayText,
  speakTextWithBunga,
  stopVoicePlayback,
  unlockAudioPlayback,
} from '../utils/voiceAssistant';
import { parseBungaVoiceCommand, type VoiceNavAction } from '../utils/voiceCommands';
import type { AppLanguage } from '../utils/i18n';
import { CHAPTERS } from '../data/chapters';

interface BungaFloatingWidgetProps {
  lang?: AppLanguage;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  chapter: ChapterTheme;
  lesson: LessonData;
  soundVolume: number;
  onEnsureAudioUnmuted?: () => void;
  onExecuteVoiceAction: (action: VoiceNavAction) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  streaming?: boolean;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<{ isFinal?: boolean } & ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const WELCOME_EN =
  "Hi! I'm BUNGA. Tap the microphone once to start a live voice chat—I'll listen, transcribe live, and speak right back!";
const WELCOME_MS =
  'Hai! Saya BUNGA. Tekan mikrofon sekali untuk mula sembang suara secara langsung—saya dengar, papar teks, dan terus membalas dengan suara!';

// Voice Activity Detection tuning for MediaRecorder fallback (iPad / Safari / iframes)
const VAD_SPEECH_RMS_THRESHOLD = 0.032;
const VAD_SPEECH_MIN_MS = 100;
const VAD_POST_SPEECH_SILENCE_MS = 1350;
const VAD_MAX_RECORD_MS = 15000;
const VAD_IDLE_TIMEOUT_MS = 9000;

// Fast end-of-utterance pause detection for Web SpeechRecognition
const SPEECH_SILENCE_COMMIT_MS = 1150;
const REARM_DELAY_MS = 240;

let msgSeq = 0;
function makeMsgId(prefix: string): string {
  msgSeq += 1;
  return `${prefix}-${Date.now()}-${msgSeq}`;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function getSupportedAudioMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/ogg',
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

function isIosLikeDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

function getMicErrorMessage(err: unknown, isMs: boolean): string {
  const errName = String((err as { name?: string })?.name || err || '');
  if (/InsecureContext/i.test(errName)) {
    return isMs
      ? 'Mikrofon memerlukan sambungan selamat (HTTPS). Sila buka pautan laman web yang bermula dengan https://.'
      : 'Microphone access requires a secure HTTPS connection. Please open the published https:// link.';
  }
  if (/NotFound|DevicesNotFound/i.test(errName)) {
    return isMs
      ? 'Tiada mikrofon dikesan pada peranti ini. Sila sambungkan mikrofon atau taip di bawah.'
      : 'No microphone was detected on this device. Please connect a mic or type below.';
  }
  if (/NotReadable|TrackStart/i.test(errName)) {
    return isMs
      ? 'Mikrofon sedang digunakan oleh aplikasi atau tab lain. Tutup aplikasi tersebut dan cuba lagi.'
      : 'Your microphone is being used by another app or tab. Close it and try again.';
  }
  if (isIosLikeDevice()) {
    return isMs
      ? 'Akses mikrofon disekat. Di iPad/iPhone: tekan ikon "aA" / Tetapan Laman Web di bar alamat → Mikrofon → Benarkan (Allow), kemudian cuba semula.'
      : 'Microphone access is blocked. On iPad/iPhone: tap the "aA" / Website Settings icon in the address bar → Microphone → Allow, then tap again.';
  }
  return isMs
    ? 'Akses mikrofon disekat. Klik ikon kunci/mikrofon pada bar alamat pelayar → Mikrofon → Benarkan (Allow), kemudian cuba semula.'
    : 'Microphone access is blocked. Click the lock/mic icon in your browser address bar → Microphone → Allow, then tap again.';
}

export const BungaFloatingWidget: React.FC<BungaFloatingWidgetProps> = ({
  lang = 'en',
  open,
  onOpenChange,
  chapter,
  lesson,
  soundVolume,
  onEnsureAudioUnmuted,
  onExecuteVoiceAction,
}) => {
  const isMs = lang === 'ms';
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: lang === 'ms' ? WELCOME_MS : WELCOME_EN,
    },
  ]);
  const [input, setInput] = useState('');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [transcribing, setTranscribing] = useState(false);
  const [responding, setResponding] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [recordingFallback, setRecordingFallback] = useState(false);
  const [conversationActive, setConversationActive] = useState(false);
  const [langPref, setLangPref] = useState<'auto' | 'en' | 'ms'>(lang === 'ms' ? 'ms' : 'en');
  const [twoWayLoop, setTwoWayLoop] = useState(true);
  const [voiceMode, setVoiceMode] = useState<'gemini' | 'browser' | 'unavailable' | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [failedAudioReply, setFailedAudioReply] = useState<string | null>(null);
  const [autoplayPrompt, setAutoplayPrompt] = useState<string | null>(null);
  const [commandToast, setCommandToast] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);
  const [vadSpeechDetected, setVadSpeechDetected] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const levelRafRef = useRef<number | null>(null);
  const interimCmdTimerRef = useRef<number | null>(null);
  const silenceCommitTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const rearmTimerRef = useRef<number | null>(null);
  const askAbortRef = useRef<AbortController | null>(null);
  const transcribeAbortRef = useRef<AbortController | null>(null);
  const discardRecordingRef = useRef(false);
  const preferMediaRecorderRef = useRef(false);
  const listeningRef = useRef(false);
  const respondingRef = useRef(false);
  const speakingRef = useRef(false);
  const conversationActiveRef = useRef(false);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const openRef = useRef(open);
  const twoWayLoopRef = useRef(twoWayLoop);

  openRef.current = open;
  twoWayLoopRef.current = twoWayLoop;
  listeningRef.current = listening;
  respondingRef.current = responding;
  speakingRef.current = speaking;
  conversationActiveRef.current = conversationActive;
  messagesRef.current = messages;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, liveTranscript, transcribing]);

  const stopLevelMeter = useCallback(() => {
    if (levelRafRef.current !== null) {
      window.cancelAnimationFrame(levelRafRef.current);
      levelRafRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        void audioCtxRef.current.close();
      } catch {
        // ignore close errors
      }
      audioCtxRef.current = null;
    }
    setMicLevel(0);
    setVadSpeechDetected(false);
  }, []);

  const clearTimers = useCallback(() => {
    if (interimCmdTimerRef.current !== null) {
      window.clearTimeout(interimCmdTimerRef.current);
      interimCmdTimerRef.current = null;
    }
    if (silenceCommitTimerRef.current !== null) {
      window.clearTimeout(silenceCommitTimerRef.current);
      silenceCommitTimerRef.current = null;
    }
    if (rearmTimerRef.current !== null) {
      window.clearTimeout(rearmTimerRef.current);
      rearmTimerRef.current = null;
    }
  }, []);

  const cancelInFlightRequests = useCallback(() => {
    if (askAbortRef.current) {
      const ctrl = askAbortRef.current;
      askAbortRef.current = null;
      ctrl.abort();
    }
    if (transcribeAbortRef.current) {
      const ctrl = transcribeAbortRef.current;
      transcribeAbortRef.current = null;
      ctrl.abort();
    }
    setResponding(false);
    setTranscribing(false);
    setMessages((prev) =>
      prev
        .filter((m) => !(m.streaming && !m.text.trim()))
        .map((m) => (m.streaming ? { ...m, streaming: false } : m)),
    );
  }, []);

  const stopAllMicCapture = useCallback(
    (discard = true) => {
      discardRecordingRef.current = discard;
      clearTimers();
      stopLevelMeter();
      if (recognitionRef.current) {
        const rec = recognitionRef.current;
        recognitionRef.current = null;
        try {
          if (discard) {
            rec.onresult = null;
            rec.onend = null;
            rec.onerror = null;
          }
          rec.stop();
        } catch {
          // ignore stop errors
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (discard && mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      }
      setListening(false);
      setRecordingFallback(false);
      if (discard) {
        setLiveTranscript('');
      }
    },
    [clearTimers, stopLevelMeter],
  );

  const endConversation = useCallback(() => {
    conversationActiveRef.current = false;
    setConversationActive(false);
    stopAllMicCapture(true);
    cancelInFlightRequests();
    stopVoicePlayback();
    setSpeaking(false);
  }, [cancelInFlightRequests, stopAllMicCapture]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
      endConversation();
    };
  }, [endConversation]);

  useEffect(() => {
    endConversation();
    setVoiceMode(null);
    setLangPref(lang === 'ms' ? 'ms' : 'en');
    setMessages((prev) => {
      if (
        prev.length === 1 &&
        prev[0].role === 'assistant' &&
        (prev[0].text === WELCOME_EN || prev[0].text === WELCOME_MS)
      ) {
        return [{ id: 'welcome', role: 'assistant', text: lang === 'ms' ? WELCOME_MS : WELCOME_EN }];
      }
      return prev;
    });
  }, [lang, endConversation]);

  useEffect(() => {
    if (!open) {
      endConversation();
    }
  }, [open, endConversation]);

  const contextSummary = [
    `Textbook Summary: ${lesson.originalTextbook.summary}`,
    `Simple Explanation: ${lesson.simpleExplanation}`,
    `Additional Notes: ${lesson.additionalNotes.whatItMeans} ${lesson.additionalNotes.whyItMatters}`,
    `Key Terms: ${lesson.keyTerms.map((k) => `${k.term}: ${k.definition}`).join('; ')}`,
  ].join('\n');

  const allChaptersSummary = CHAPTERS.map(
    (ch) =>
      `Chapter ${ch.number} - ${ch.title}: ${ch.openingStory} Lessons: ${ch.lessons
        .map((l) => `${l.number} ${l.title}`)
        .join(', ')}.`,
  ).join('\n');

  const startListeningSessionRef = useRef<(isAutoRearm?: boolean) => void>(() => {});

  const scheduleAutoRearm = useCallback((delayMs = REARM_DELAY_MS) => {
    if (rearmTimerRef.current !== null) {
      window.clearTimeout(rearmTimerRef.current);
      rearmTimerRef.current = null;
    }
    if (!openRef.current || !twoWayLoopRef.current || !conversationActiveRef.current) return;
    rearmTimerRef.current = window.setTimeout(() => {
      rearmTimerRef.current = null;
      if (
        openRef.current &&
        twoWayLoopRef.current &&
        conversationActiveRef.current &&
        !listeningRef.current &&
        !respondingRef.current &&
        !speakingRef.current
      ) {
        startListeningSessionRef.current(true);
      }
    }, delayMs);
  }, []);

  const speakReplyAndContinue = useCallback(
    (replyText: string, shouldContinueListening: boolean) => {
      const cleanReply = replyText.trim();
      if (!cleanReply) {
        setSpeaking(false);
        if (shouldContinueListening) scheduleAutoRearm(REARM_DELAY_MS);
        return;
      }

      // Match spoken language automatically while using Google AI Studio's Aoede voice
      // consistently for both Bahasa Melayu and English replies in BUNGA AI.
      const detectedLang = detectMalayText(cleanReply) ? 'ms' : 'en';
      const audibleVolume = soundVolume > 0 ? soundVolume : 0.9;

      setAutoplayPrompt(null);
      setFailedAudioReply(null);

      speakTextWithBunga(cleanReply, {
        volume: audibleVolume,
        languageHint: detectedLang,
        voiceOverride: 'Aoede',
        styleMode: 'bunga',
        disableBrowserFallback: detectedLang === 'ms',
        onStart: () => setSpeaking(true),
        onEnd: () => {
          setSpeaking(false);
          if (shouldContinueListening) {
            scheduleAutoRearm(REARM_DELAY_MS);
          }
        },
        onFallbackNotice: (mode, reason) => {
          setVoiceMode(mode);
          if (mode === 'unavailable') {
            setSpeaking(false);
            if (reason === 'autoplayBlocked') {
              setAutoplayPrompt(cleanReply);
              setMicError(null);
              return;
            }
            setFailedAudioReply(cleanReply);
            setMicError(
              reason === 'rateLimited'
                ? detectedLang === 'ms'
                  ? 'Had harian suara percuma Aoede (10 kali/hari) telah habis buat masa ini. Tiada suara robotik dimainkan.'
                  : 'The voice service is briefly busy. Tap Retry Audio.'
                : reason === 'playbackFailed'
                  ? detectedLang === 'ms'
                    ? 'Audio gagal dimainkan. Tekan Cuba Semula Audio untuk mendengar jawapan.'
                    : 'Audio playback failed. Tap Retry Audio to hear the response.'
                  : detectedLang === 'ms'
                    ? 'Suara Aoede Bahasa Melayu tidak tersedia buat masa ini. Tiada suara robotik dimainkan.'
                    : 'Voice playback is unavailable right now. Tap Retry Audio.',
            );
          } else {
            setAutoplayPrompt(null);
            setFailedAudioReply(null);
            setMicError(null);
          }
        },
      });
    },
    [scheduleAutoRearm, soundVolume],
  );

  const showCommandToast = useCallback((label: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setCommandToast(label);
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setCommandToast(null);
    }, 2600);
  }, []);

  const executeInstantCommand = useCallback(
    (rawText: string, cmd: ReturnType<typeof parseBungaVoiceCommand>, fromVoice: boolean) => {
      setMicError(null);
      setFailedAudioReply(null);
      setInput('');
      setLiveTranscript('');

      // 1. Navigate immediately (App nav may call stopVoicePlayback before our reply starts)
      if (cmd.action) {
        onExecuteVoiceAction(cmd.action);
      }

      // 2. Crisp visual badge + log in chat history
      const label = cmd.reply || (isMs ? 'Arahan dilaksanakan.' : 'Command executed.');
      showCommandToast(label);
      setMessages((prev) => [
        ...prev,
        { id: makeMsgId('u'), role: 'user', text: rawText },
        { id: makeMsgId('a'), role: 'assistant', text: label },
      ]);

      // 3. ALWAYS speak the confirmation aloud automatically (and re-arm mic afterward if hands-free)
      soundFX.playSuccess();
      speakReplyAndContinue(label, fromVoice);
    },
    [isMs, onExecuteVoiceAction, showCommandToast, speakReplyAndContinue],
  );

  const fetchNonStreamFallback = useCallback(
    async (
      payload: Record<string, unknown>,
      signal: AbortSignal,
    ): Promise<string | null> => {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal,
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { answer?: string };
      return data.answer?.trim() || null;
    },
    [],
  );

  const sendToBunga = useCallback(
    async (rawText: string, fromVoice: boolean) => {
      const trimmed = rawText.trim();
      if (!trimmed) return;

      // Interrupt any active speech or prior streaming reply smoothly
      stopVoicePlayback();
      setSpeaking(false);
      cancelInFlightRequests();

      // 1. Built-in voice navigation commands fire instantaneously (0ms AI wait)
      const cmd = parseBungaVoiceCommand(trimmed, langPref);
      if (cmd.handled && cmd.instant && cmd.action) {
        executeInstantCommand(trimmed, cmd, fromVoice);
        return;
      }

      setMicError(null);
      setInput('');
      setLiveTranscript('');

      const userMsg: ChatMessage = { id: makeMsgId('u'), role: 'user', text: trimmed };
      const historyPayload = [...messagesRef.current, userMsg]
        .filter((m) => m.text.trim().length > 0)
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text }));

      if (cmd.handled && cmd.reply) {
        const assistantMsg: ChatMessage = { id: makeMsgId('a'), role: 'assistant', text: cmd.reply };
        setMessages((prev) => [...prev, userMsg, assistantMsg]);
        soundFX.playBungaChirp();
        speakReplyAndContinue(cmd.reply, fromVoice);
        return;
      }

      // 2. Append user message + live streaming assistant bubble immediately
      const streamMsgId = makeMsgId('a');
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: streamMsgId, role: 'assistant', text: '', streaming: true },
      ]);

      const controller = new AbortController();
      askAbortRef.current = controller;
      setResponding(true);

      const explicitEn =
        /\b(in english|speak english|explain in english|answer in english|reply in english|bahasa inggeris|dalam bi|versi english|english please)\b/i.test(
          trimmed,
        );
      const explicitMs =
        /\b(in malay|in bahasa melayu|speak malay|explain in malay|answer in malay|reply in malay|dalam bahasa melayu|bahasa melayu|dalam bm|cakap melayu|versi melayu|melayu please)\b/i.test(
          trimmed,
        );
      const effectiveLangPref = explicitEn ? 'en' : explicitMs ? 'ms' : langPref;

      const requestPayload = {
        question: trimmed,
        chapterTitle: `${isMs ? 'Bab' : 'Chapter'} ${chapter.number}: ${chapter.title}`,
        lessonTitle: `${lesson.number}: ${lesson.title}`,
        contextSummary,
        allChaptersSummary,
        preferredLanguage: effectiveLangPref,
        history: historyPayload,
      };

      const updateStreamBubble = (text: string, stillStreaming: boolean) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === streamMsgId ? { ...m, text, streaming: stillStreaming } : m)),
        );
      };

      let finalAnswer = '';
      try {
        const res = await fetch('/api/ai/ask-stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestPayload),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';
        if (res.ok && res.body && contentType.includes('text/event-stream')) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (controller.signal.aborted) break;

            buffer += decoder.decode(value, { stream: true });
            const blocks = buffer.split('\n\n');
            buffer = blocks.pop() ?? '';

            for (const block of blocks) {
              const line = block
                .split('\n')
                .find((l) => l.startsWith('data:'));
              if (!line) continue;
              const jsonText = line.slice(5).trim();
              if (!jsonText) continue;

              let event: {
                delta?: string;
                done?: boolean;
                answer?: string;
                error?: string;
                rateLimited?: boolean;
                retryAfterSec?: number;
              };
              try {
                event = JSON.parse(jsonText) as typeof event;
              } catch {
                continue;
              }

              if (event.delta) {
                finalAnswer += event.delta;
                updateStreamBubble(finalAnswer, true);
              } else if (event.done && event.answer) {
                finalAnswer = event.answer.trim();
                updateStreamBubble(finalAnswer, false);
              } else if (event.rateLimited) {
                const secs = Math.max(3, event.retryAfterSec ?? 5);
                finalAnswer =
                  isMs || langPref === 'ms'
                    ? `BUNGA sedang sibuk seketika. Sila tanya semula dalam ${secs} saat ya.`
                    : `I'm briefly busy right now. Please ask again in about ${secs} seconds!`;
                updateStreamBubble(finalAnswer, false);
                if (askAbortRef.current === controller) {
                  askAbortRef.current = null;
                  setResponding(false);
                }
                // Still speak the polite notice automatically aloud
                speakReplyAndContinue(finalAnswer, false);
                return;
              } else if (event.error) {
                throw new Error(event.error);
              }
            }
          }
        } else {
          // Graceful fallback to non-streaming /api/ai/ask
          const fallback = await fetchNonStreamFallback(requestPayload, controller.signal);
          if (fallback) {
            finalAnswer = fallback;
            updateStreamBubble(finalAnswer, false);
          }
        }

        if (controller.signal.aborted) return;

        finalAnswer = finalAnswer.trim();
        if (finalAnswer) {
          updateStreamBubble(finalAnswer, false);
          if (askAbortRef.current === controller) {
            askAbortRef.current = null;
            setResponding(false);
          }
          soundFX.playBungaChirp();
          // Single voice playback per finished reply (preserves authentic ms-MY voice & Free Tier 3 RPM)
          speakReplyAndContinue(finalAnswer, fromVoice);
        } else {
          const fallbackReply =
            isMs || langPref === 'ms'
              ? `Berikut ialah idea utama daripada ${lesson.number}: ${lesson.simpleExplanation}`
              : `Here is the key idea from ${lesson.number}: ${lesson.simpleExplanation}`;
          updateStreamBubble(fallbackReply, false);
          if (askAbortRef.current === controller) {
            askAbortRef.current = null;
            setResponding(false);
          }
          speakReplyAndContinue(fallbackReply, fromVoice);
        }
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === 'AbortError' || controller.signal.aborted) {
          return;
        }
        const offlineReply =
          isMs || langPref === 'ms'
            ? `Berikut ialah idea utama daripada ${lesson.number}: ${lesson.simpleExplanation}`
            : `Here is the key idea from ${lesson.number}: ${lesson.simpleExplanation}`;
        updateStreamBubble(offlineReply, false);
        if (askAbortRef.current === controller) {
          askAbortRef.current = null;
          setResponding(false);
        }
        speakReplyAndContinue(offlineReply, false);
      } finally {
        if (askAbortRef.current === controller) {
          askAbortRef.current = null;
          setResponding(false);
        }
      }
    },
    [
      allChaptersSummary,
      cancelInFlightRequests,
      chapter.number,
      chapter.title,
      contextSummary,
      executeInstantCommand,
      fetchNonStreamFallback,
      isMs,
      langPref,
      lesson.number,
      lesson.simpleExplanation,
      lesson.title,
      speakReplyAndContinue,
    ],
  );

  const startLevelMeterWithVad = useCallback(
    (
      stream: MediaStream,
      isAutoRearm: boolean,
      onAutoStop: (hasSpeech: boolean) => void,
    ) => {
      stopLevelMeter();
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        audioCtxRef.current = ctx;

        const data = new Uint8Array(analyser.frequencyBinCount);
        const recordStartedAt = performance.now();
        let speechAccumMs = 0;
        let speechStarted = false;
        let lastFrameAt = recordStartedAt;
        let lastSpeechAt = recordStartedAt;
        let stoppedByVad = false;

        const tick = () => {
          if (!audioCtxRef.current || stoppedByVad) return;
          const now = performance.now();
          const dt = Math.min(120, Math.max(0, now - lastFrameAt));
          lastFrameAt = now;

          analyser.getByteTimeDomainData(data);
          let sumSq = 0;
          for (let i = 0; i < data.length; i += 1) {
            const v = (data[i] - 128) / 128;
            sumSq += v * v;
          }
          const rms = Math.sqrt(sumSq / data.length);
          const normalized = Math.min(1, rms * 4.5);
          setMicLevel(normalized);

          if (rms >= VAD_SPEECH_RMS_THRESHOLD) {
            speechAccumMs += dt;
            lastSpeechAt = now;
            if (!speechStarted && speechAccumMs >= VAD_SPEECH_MIN_MS) {
              speechStarted = true;
              setVadSpeechDetected(true);
            }
          } else {
            speechAccumMs = Math.max(0, speechAccumMs - dt * 0.5);
          }

          // Automatic end-of-speech detection!
          if (speechStarted && now - lastSpeechAt >= VAD_POST_SPEECH_SILENCE_MS) {
            stoppedByVad = true;
            onAutoStop(true);
            return;
          }
          // Safety cap so background noise never records indefinitely
          if (speechStarted && now - recordStartedAt >= VAD_MAX_RECORD_MS) {
            stoppedByVad = true;
            onAutoStop(true);
            return;
          }
          // Quiet idle timeout on automatic follow-up turns
          if (isAutoRearm && !speechStarted && now - recordStartedAt >= VAD_IDLE_TIMEOUT_MS) {
            stoppedByVad = true;
            onAutoStop(false);
            return;
          }

          levelRafRef.current = window.requestAnimationFrame(tick);
        };
        tick();
      } catch {
        // Ignore visualizer/VAD failures; manual tap-to-send still works
      }
    },
    [stopLevelMeter],
  );

  const startMediaRecorderCapture = useCallback(
    async (isAutoRearm = false) => {
      if (typeof window !== 'undefined' && !window.isSecureContext) {
        setMicError(getMicErrorMessage('InsecureContext', isMs));
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setMicError(
          isMs
            ? 'Akses mikrofon tidak tersedia pada pelayar ini. Sila taip di bawah.'
            : 'Microphone access is unavailable in this browser. Please type below.',
        );
        return;
      }

      try {
        setMicError(null);
        discardRecordingRef.current = false;

        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });
        } catch (constraintErr) {
          const name = String((constraintErr as { name?: string })?.name || '');
          if (/Overconstrained/i.test(name)) {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          } else {
            throw constraintErr;
          }
        }

        if (!openRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        mediaStreamRef.current = stream;

        const mimeType = getSupportedAudioMimeType();
        const recorder = mimeType
          ? new MediaRecorder(stream, { mimeType })
          : new MediaRecorder(stream);
        const chunks: BlobPart[] = [];

        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };

        recorder.onstop = async () => {
          const shouldDiscard = discardRecordingRef.current;
          stopLevelMeter();
          setListening(false);
          setRecordingFallback(false);
          stream.getTracks().forEach((t) => t.stop());
          if (mediaStreamRef.current === stream) {
            mediaStreamRef.current = null;
          }
          if (mediaRecorderRef.current === recorder) {
            mediaRecorderRef.current = null;
          }

          if (shouldDiscard) return;

          const actualType = recorder.mimeType || mimeType || 'audio/webm';
          const blob = new Blob(chunks, { type: actualType });
          if (chunks.length === 0 || blob.size < 200) {
            if (!isAutoRearm) {
              setMicError(
                isMs
                  ? 'Tiada suara dirakam—sila bercakap lebih dekat dengan mikrofon.'
                  : 'No voice was recorded—please speak closer to the mic.',
              );
            }
            return;
          }

          const ctrl = new AbortController();
          transcribeAbortRef.current = ctrl;
          setTranscribing(true);
          try {
            const audioBase64 = await blobToBase64(blob);
            if (ctrl.signal.aborted) return;

            const res = await fetch('/api/ai/transcribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                audioBase64,
                mimeType: actualType,
                preferredLanguage: langPref,
              }),
              signal: ctrl.signal,
            });
            const data = (await res.json()) as { transcript?: string };
            if (transcribeAbortRef.current === ctrl) {
              transcribeAbortRef.current = null;
              setTranscribing(false);
            }
            if (ctrl.signal.aborted) return;

            const spoken = data.transcript?.trim();
            if (res.ok && spoken) {
              void sendToBunga(spoken, true);
            } else if (isAutoRearm) {
              conversationActiveRef.current = false;
              setConversationActive(false);
            } else {
              setMicError(
                isMs
                  ? 'Perkataan kurang jelas didengar—sila cuba bercakap lebih dekat dengan mikrofon.'
                  : 'Could not hear words clearly—please try speaking closer to the mic.',
              );
            }
          } catch (err: unknown) {
            if ((err as { name?: string })?.name === 'AbortError' || ctrl.signal.aborted) return;
            if (transcribeAbortRef.current === ctrl) {
              transcribeAbortRef.current = null;
              setTranscribing(false);
            }
            setMicError(
              isMs
                ? 'Transkripsi suara gagal—sila cuba lagi atau taip di bawah.'
                : 'Voice transcription failed—please try again or type below.',
            );
          }
        };

        mediaRecorderRef.current = recorder;
        setListening(true);
        setRecordingFallback(true);
        recorder.start(250);

        startLevelMeterWithVad(stream, isAutoRearm, (hasSpeech) => {
          if (!hasSpeech) {
            // Quiet follow-up turn: gracefully exit hands-free standby with no error
            conversationActiveRef.current = false;
            setConversationActive(false);
            stopAllMicCapture(true);
            return;
          }
          if (mediaRecorderRef.current === recorder && recorder.state !== 'inactive') {
            discardRecordingRef.current = false;
            stopLevelMeter();
            try {
              recorder.stop();
            } catch {
              // ignore
            }
          }
        });
      } catch (err) {
        stopLevelMeter();
        setListening(false);
        setRecordingFallback(false);
        conversationActiveRef.current = false;
        setConversationActive(false);
        setMicError(getMicErrorMessage(err, isMs));
      }
    },
    [isMs, langPref, sendToBunga, startLevelMeterWithVad, stopAllMicCapture, stopLevelMeter],
  );

  const startListeningSession = useCallback(
    (isAutoRearm = false) => {
      if (!openRef.current) return;
      stopVoicePlayback();
      setSpeaking(false);
      cancelInFlightRequests();
      setMicError(null);

      if (typeof window !== 'undefined' && !window.isSecureContext) {
        setMicError(getMicErrorMessage('InsecureContext', isMs));
        return;
      }

      if (twoWayLoopRef.current) {
        conversationActiveRef.current = true;
        setConversationActive(true);
      }

      const SpeechRec =
        (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance })
          .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
          .webkitSpeechRecognition;

      if (!SpeechRec || preferMediaRecorderRef.current) {
        void startMediaRecorderCapture(isAutoRearm);
        return;
      }

      try {
        const recognition = new SpeechRec();
        recognition.lang =
          langPref === 'ms' ? 'ms-MY' : langPref === 'en' ? 'en-US' : isMs ? 'ms-MY' : 'en-US';
        recognition.interimResults = true;
        recognition.continuous = true;
        recognitionRef.current = recognition;
        setListening(true);
        setRecordingFallback(false);
        setLiveTranscript('');

        let finalCaptured = '';
        let latestInterim = '';
        let switchedToFallback = false;
        let committed = false;

        const clearSpeechTimers = () => {
          if (interimCmdTimerRef.current !== null) {
            window.clearTimeout(interimCmdTimerRef.current);
            interimCmdTimerRef.current = null;
          }
          if (silenceCommitTimerRef.current !== null) {
            window.clearTimeout(silenceCommitTimerRef.current);
            silenceCommitTimerRef.current = null;
          }
        };

        const detachAndStop = () => {
          clearSpeechTimers();
          recognitionRef.current = null;
          try {
            recognition.onresult = null;
            recognition.onend = null;
            recognition.onerror = null;
            recognition.stop();
          } catch {
            // ignore
          }
          setListening(false);
        };

        const commitUtterance = (text: string, isInstantCmd = false) => {
          if (committed) return;
          const clean = text.trim();
          if (!clean) return;
          committed = true;
          detachAndStop();
          setLiveTranscript('');
          if (isInstantCmd) {
            const cmd = parseBungaVoiceCommand(clean, langPref);
            if (cmd.handled && cmd.instant && cmd.action) {
              executeInstantCommand(clean, cmd, true);
              return;
            }
          }
          void sendToBunga(clean, true);
        };

        recognition.onresult = (event) => {
          if (committed) return;
          let interim = '';
          let finalText = '';
          for (let i = 0; i < event.results.length; i += 1) {
            const item = event.results[i];
            const txt = item?.[0]?.transcript || '';
            if (item.isFinal) {
              finalText += txt + ' ';
            } else {
              interim += txt;
            }
          }
          const trimmedFinal = finalText.trim();
          const trimmedInterim = interim.trim();
          finalCaptured = trimmedFinal;
          latestInterim = trimmedInterim;

          const combined = [trimmedFinal, trimmedInterim].filter(Boolean).join(' ').trim();
          setLiveTranscript(combined);

          if (!combined) return;

          // Instant navigation fast-path: fire immediately on final, or 280ms debounce on interim
          if (interimCmdTimerRef.current !== null) {
            window.clearTimeout(interimCmdTimerRef.current);
            interimCmdTimerRef.current = null;
          }
          const quickCmd = parseBungaVoiceCommand(combined, langPref);
          if (quickCmd.handled && quickCmd.instant && quickCmd.action) {
            if (trimmedFinal && !trimmedInterim) {
              commitUtterance(combined, true);
              return;
            }
            interimCmdTimerRef.current = window.setTimeout(() => {
              interimCmdTimerRef.current = null;
              commitUtterance(combined, true);
            }, 280);
            return;
          }

          // Natural end-of-utterance pause detection: auto-send after ~1.15s of silence
          if (silenceCommitTimerRef.current !== null) {
            window.clearTimeout(silenceCommitTimerRef.current);
          }
          silenceCommitTimerRef.current = window.setTimeout(() => {
            silenceCommitTimerRef.current = null;
            commitUtterance([finalCaptured, latestInterim].filter(Boolean).join(' '));
          }, SPEECH_SILENCE_COMMIT_MS);
        };

        recognition.onerror = (ev) => {
          if (committed) return;
          clearSpeechTimers();
          recognitionRef.current = null;
          setListening(false);
          setLiveTranscript('');
          const errCode = ev?.error || '';
          if (errCode === 'not-allowed') {
            conversationActiveRef.current = false;
            setConversationActive(false);
            setMicError(getMicErrorMessage('NotAllowedError', isMs));
            return;
          }
          if (errCode === 'no-speech') {
            if (isAutoRearm) {
              // Quiet follow-up turn: leave live mode gently without error alert
              conversationActiveRef.current = false;
              setConversationActive(false);
            } else {
              setMicError(
                isMs
                  ? 'Tiada suara dikesan—tekan mikrofon dan bercakap dengan jelas.'
                  : 'No speech detected—tap the mic and speak clearly.',
              );
            }
            return;
          }
          if (errCode === 'aborted') {
            return;
          }
          switchedToFallback = true;
          preferMediaRecorderRef.current = true;
          void startMediaRecorderCapture(isAutoRearm);
        };

        recognition.onend = () => {
          clearSpeechTimers();
          recognitionRef.current = null;
          if (switchedToFallback || committed) return;
          setListening(false);
          const spokenText = [finalCaptured, latestInterim].filter(Boolean).join(' ').trim();
          setLiveTranscript('');
          if (spokenText) {
            committed = true;
            void sendToBunga(spokenText, true);
          } else if (isAutoRearm) {
            conversationActiveRef.current = false;
            setConversationActive(false);
          }
        };

        recognition.start();
      } catch {
        preferMediaRecorderRef.current = true;
        void startMediaRecorderCapture(isAutoRearm);
      }
    },
    [
      cancelInFlightRequests,
      executeInstantCommand,
      isMs,
      langPref,
      sendToBunga,
      startMediaRecorderCapture,
    ],
  );

  startListeningSessionRef.current = startListeningSession;

  const handlePrimaryVoiceButton = useCallback(() => {
    unlockAudioPlayback();
    onEnsureAudioUnmuted?.();
    // If actively listening via MediaRecorder, tap sends immediately
    if (listeningRef.current) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        stopAllMicCapture(false);
      } else {
        // With SpeechRecognition, if user has spoken text, commit it right away; else stop cleanly
        const pending = liveTranscript.trim();
        stopAllMicCapture(true);
        if (pending) {
          void sendToBunga(pending, true);
        } else {
          conversationActiveRef.current = false;
          setConversationActive(false);
        }
      }
      return;
    }

    // If BUNGA is currently replying or speaking, tap immediately interrupts & listens!
    startListeningSession(false);
  }, [liveTranscript, onEnsureAudioUnmuted, sendToBunga, startListeningSession, stopAllMicCapture]);

  // Compact Minimized Corner Widget
  if (!open) {
    return (
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            unlockAudioPlayback();
            soundFX.playBungaChirp();
            onOpenChange(true);
          }}
          className="group flex items-center gap-2.5 rounded-full pl-2 pr-4 py-1.5 shadow-xl border border-white/60 text-white transition-transform hover:scale-105"
          style={{ backgroundColor: chapter.bungaColor }}
          aria-label={isMs ? 'Buka Pembantu Suara BUNGA AI' : 'Open BUNGA AI Voice Assistant'}
        >
          <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0">
            <BungaSvg color={chapter.bungaColor} accent={chapter.bungaAccent} mood="waving" size={32} />
          </span>
          <span className="text-left leading-tight">
            <span className="block font-heading font-extrabold text-xs whitespace-nowrap">BUNGA AI</span>
            <span className="block text-[10px] opacity-90 whitespace-nowrap">
              {isMs ? 'Sembang Suara' : 'Voice Chat'}
            </span>
          </span>
          <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center ml-0.5">
            <Mic className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>
    );
  }

  const isBusy = listening || speaking || responding || transcribing || conversationActive;

  // Expanded Small Corner Two-Way Voice Widget
  return (
    <aside
      aria-label={isMs ? 'Pembantu Suara Dua Hala BUNGA' : 'BUNGA Two-Way Voice Assistant'}
      className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[78vh] rounded-3xl bg-white/95 backdrop-blur-md border border-purple-200 shadow-2xl flex flex-col overflow-hidden text-slate-900"
    >
      {/* Compact Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-[#F3E8FF] via-[#FFF1F2] to-[#E0F7FA] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <BungaSvg
            color={chapter.bungaColor}
            accent={chapter.bungaAccent}
            mood={speaking ? 'celebrating' : listening ? 'thinking' : 'waving'}
            speaking={speaking}
            size={42}
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-extrabold text-sm text-slate-900">BUNGA AI</span>
              <span className="text-[11px] font-semibold text-purple-800 truncate">
                {listening
                  ? isMs
                    ? '· Mendengar'
                    : '· Listening'
                  : transcribing
                    ? isMs
                      ? '· Memproses'
                      : '· Capturing'
                    : speaking
                      ? isMs
                        ? '· Bercakap'
                        : '· Speaking'
                      : responding
                        ? isMs
                          ? '· Membalas'
                          : '· Replying'
                        : conversationActive
                          ? isMs
                            ? '· Langsung'
                            : '· Live'
                          : isMs
                            ? '· Suara Sedia'
                            : '· Voice Ready'}
              </span>
            </div>
            <div className="text-[11px] text-slate-600 truncate">
              {isMs ? 'Perbualan Langsung BM & EN' : 'EN & BM Live Voice'}{' '}
              {voiceMode && voiceMode !== 'unavailable'
                ? `· ${voiceMode === 'gemini' ? 'Studio' : isMs ? 'Peranti' : 'Device'}`
                : ''}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenChange(false);
            }}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-white/70"
            aria-label={isMs ? 'Kecilkan BUNGA' : 'Minimize BUNGA'}
            title={isMs ? 'Kecilkan ke sudut' : 'Minimize to corner'}
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              endConversation();
              onOpenChange(false);
            }}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-white/70"
            aria-label={isMs ? 'Tutup BUNGA' : 'Close BUNGA'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Language + Two-Way Loop Controls */}
      <div className="px-3.5 py-2 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'auto', label: 'EN/BM' },
              { id: 'en', label: 'EN' },
              { id: 'ms', label: 'BM' },
            ] as const
          ).map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                stopVoicePlayback();
                setSpeaking(false);
                setLangPref(l.id);
              }}
              className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors ${
                langPref === l.id
                  ? 'bg-purple-700 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            setTwoWayLoop((v) => {
              const next = !v;
              if (!next) {
                conversationActiveRef.current = false;
                setConversationActive(false);
              }
              return next;
            });
          }}
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border transition-colors ${
            twoWayLoop
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-white border-slate-200 text-slate-600'
          }`}
          title={
            isMs
              ? 'Mendengar semula secara automatik selepas BUNGA selesai bercakap'
              : 'Automatically listen again after BUNGA finishes speaking'
          }
        >
          <Radio className="w-3 h-3" />
          {twoWayLoop
            ? isMs
              ? 'Mod Langsung HIDUP'
              : 'Hands-Free ON'
            : isMs
              ? 'Satu Giliran'
              : 'Single Turn'}
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-slate-50/40 min-h-[180px]">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed transition-all ${
                msg.role === 'user'
                  ? 'bg-[#6D28D9] text-white'
                  : 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
              }`}
            >
              {msg.text ? (
                <p>
                  {msg.text}
                  {msg.streaming && (
                    <span
                      className="inline-block w-1.5 h-3.5 ml-1 bg-purple-500 align-middle animate-pulse rounded-xs"
                      aria-hidden="true"
                    />
                  )}
                </p>
              ) : (
                <span className="inline-flex items-center gap-1 py-1" aria-label={isMs ? 'Membalas' : 'Replying'}>
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce"
                      style={{ animationDelay: `${dot * 120}ms` }}
                    />
                  ))}
                </span>
              )}
              {msg.role === 'assistant' && msg.text && !msg.streaming && (
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioPlayback();
                    onEnsureAudioUnmuted?.();
                    stopVoicePlayback();
                    speakReplyAndContinue(msg.text, false);
                  }}
                  className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:text-purple-900"
                >
                  <Volume2 className="w-3 h-3" />
                  {isMs ? 'Dengar Semula' : 'Speak Again'}
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Live Spoken Transcript Bubble */}
        {(liveTranscript || (listening && recordingFallback)) && (
          <div className="flex justify-end">
            <div className="max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed bg-[#6D28D9]/85 text-white shadow-xs">
              {liveTranscript ? (
                <p className="flex items-start gap-2">
                  <span className="w-2 h-2 mt-1.5 rounded-full bg-rose-300 animate-pulse shrink-0" />
                  <span>{liveTranscript}</span>
                </p>
              ) : (
                <p className="inline-flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full bg-rose-300 animate-pulse shrink-0" />
                  <span>
                    {vadSpeechDetected
                      ? isMs
                        ? 'Mendengar ayat anda...'
                        : 'Hearing you speak...'
                      : isMs
                        ? 'Sedia mendengar — bercakap sahaja'
                        : 'Ready — go ahead and speak'}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        {transcribing && (
          <div className="flex justify-end">
            <div className="rounded-2xl px-3.5 py-2 bg-purple-100 text-purple-900 text-xs inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce [animation-delay:120ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce [animation-delay:240ms]" />
            </div>
          </div>
        )}

        {autoplayPrompt && (
          <button
            type="button"
            onClick={() => {
              unlockAudioPlayback();
              const pending = autoplayPrompt;
              setAutoplayPrompt(null);
              if (pending) speakReplyAndContinue(pending, false);
            }}
            className="w-full rounded-xl border border-purple-300 bg-purple-50 hover:bg-purple-100 px-3 py-2 text-xs font-bold text-purple-900 flex items-center justify-center gap-2 transition-colors"
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            {isMs
              ? 'Tekan sekali untuk aktifkan suara automatik BUNGA'
              : 'Tap once to enable automatic BUNGA voice'}
          </button>
        )}

        {micError && (
          <div
            role="alert"
            className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 space-y-1.5"
          >
            <p>{micError}</p>
            {failedAudioReply && (
              <button
                type="button"
                onClick={() => {
                  unlockAudioPlayback();
                  onEnsureAudioUnmuted?.();
                  const retryText = failedAudioReply;
                  setFailedAudioReply(null);
                  setMicError(null);
                  speakReplyAndContinue(retryText, false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-700 hover:bg-purple-800 text-white px-2.5 py-1 text-[11px] font-bold transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                {isMs ? 'Cuba Semula Audio' : 'Retry Audio'}
              </button>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Primary Two-Way Voice Action + Quick Text Fallback */}
      <div className="p-3 border-t border-slate-200 bg-white space-y-2">
        {commandToast && (
          <div
            role="status"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-[11px] font-bold"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate">{commandToast}</span>
          </div>
        )}

        {listening && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-semibold"
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
              <span className="truncate">
                {recordingFallback
                  ? vadSpeechDetected
                    ? isMs
                      ? 'Akan hantar automatik apabila anda berhenti...'
                      : 'Auto-sends when you pause...'
                    : isMs
                      ? 'Mikrofon aktif — bercakap sekarang'
                      : 'Mic live — speak now'
                  : liveTranscript
                    ? isMs
                      ? 'Akan dijawab automatik apabila anda berhenti...'
                      : 'Auto-replies when you pause...'
                    : isMs
                      ? 'Mendengar suara anda...'
                      : 'Listening to your voice...'}
              </span>
            </span>
            {recordingFallback ? (
              <span className="inline-flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                {[0.45, 0.75, 1, 0.75, 0.45].map((scale, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-rose-500 transition-[height] duration-75"
                    style={{
                      height: `${Math.max(4, Math.round((0.2 + micLevel * 0.8) * scale * 14))}px`,
                    }}
                  />
                ))}
              </span>
            ) : (
              <span className="inline-flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                {[8, 12, 6].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-rose-500 animate-pulse"
                    style={{ height: `${h}px`, animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrimaryVoiceButton}
            className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-extrabold text-white transition-all shadow-xs ${
              listening
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-gradient-to-r from-[#6D28D9] to-[#DB2777] hover:brightness-105'
            }`}
          >
            {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {listening
              ? recordingFallback
                ? isMs
                  ? 'Hantar Sekarang'
                  : 'Send Now'
                : liveTranscript
                  ? isMs
                    ? 'Jawab Sekarang'
                    : 'Reply Now'
                  : isMs
                    ? 'Berhenti Mendengar'
                    : 'Stop Listening'
              : speaking || responding
                ? isMs
                  ? 'Sampuk & Tanya'
                  : 'Interrupt & Speak'
                : isMs
                  ? 'Mula Sembang Suara'
                  : 'Start Voice Chat'}
          </button>

          {isBusy && (
            <button
              type="button"
              onClick={endConversation}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-xs font-bold bg-rose-100 text-rose-800 hover:bg-rose-200 shrink-0"
              aria-label={isMs ? 'Tamatkan perbualan' : 'End conversation'}
            >
              <Square className="w-3.5 h-3.5" />
              {isMs ? 'Tamat' : 'End'}
            </button>
          )}
        </div>

        <p className="text-[10px] text-slate-500 leading-tight px-0.5">
          {isMs
            ? 'Arahan pantas: "Buka Bab 1–5" · "Makmal Interaktif" · "Buka Kuiz" · "Halaman Utama"'
            : 'Quick commands: "Open Chapter 1–5" · "Open Interactive Lab" · "Open Quiz" · "Go to Home"'}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!input.trim()) return;
            unlockAudioPlayback();
            onEnsureAudioUnmuted?.();
            stopAllMicCapture(true);
            void sendToBunga(input, false);
          }}
          className="flex items-center gap-1.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isMs ? 'Atau taip (Bahasa Melayu / EN)...' : 'Or type (EN / Bahasa Melayu)...'
            }
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex items-center justify-center p-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 shrink-0"
            aria-label={isMs ? 'Hantar mesej' : 'Send message'}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </aside>
  );
};
